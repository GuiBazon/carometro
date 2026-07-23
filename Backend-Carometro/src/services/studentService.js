const connect = require("../database/connect");
const createLog = require("../utils/createLog");

module.exports = class StudentService {
  static async createStudent(
    student_cpf,
    student_name,
    fk_class_id,
    jwt_user_id,
    student_picture,
  ) {
    const connection = await connect.getConnection();
    try {
      await connection.beginTransaction();

      // Se existe e está ativo bloqueia
      const checkActiveQuery = `SELECT student_id FROM students WHERE student_cpf = ? AND is_active = 1 LIMIT 1`;
      const [activeConflict] = await connection.execute(checkActiveQuery, [
        student_cpf,
      ]);
      if (activeConflict.length > 0) {
        throw { status: 409, message: "CPF já cadastrado." };
      }
      // Valida se o id da sala está desativado
      const classVerify = `SELECT class_id FROM classes WHERE class_id = ? AND is_active = 1 LIMIT 1`;
      const [classCheck] = await connection.execute(classVerify, [fk_class_id]);

      if (classCheck.length === 0) {
        throw { status: 404, message: "Turma não encontrada." };
      }

      let pictureBuffer = null;
      if (student_picture) {
        if (typeof student_picture === 'string') {
          const matches = student_picture.match(/^data:image\/([a-zA-Z+]+);base64,(.+)$/);
          if (matches && matches[2]) {
            pictureBuffer = Buffer.from(matches[2], 'base64');
          } else {
            pictureBuffer = Buffer.from(student_picture, 'base64');
          }
        } else if (Buffer.isBuffer(student_picture)) {
          pictureBuffer = student_picture;
        }
      }

      // Se existe e está desativado, reativa com novas informações
      const verifyQuery = `SELECT student_id FROM students WHERE student_cpf = ? AND is_active = 0 LIMIT 1`;
      const [result] = await connection.execute(verifyQuery, [student_cpf]);

      if (result.length > 0) {
        const activeQuery = `UPDATE students SET student_cpf = ?, student_name = ?, fk_class_id = ?, student_picture = ?, is_active = 1 WHERE student_id = ?`;
        const existingId = result[0].student_id;
        await connection.execute(activeQuery, [
          student_cpf,
          student_name,
          fk_class_id,
          pictureBuffer,
          existingId,
        ]);

        // LOG: Reativação
        await createLog(connection, "students", "REACTIVATE", existingId, student_name, jwt_user_id);
      } else {
        // Se não existe cria
        const createQuery = `INSERT INTO students (student_cpf, student_name, fk_class_id, student_picture) VALUES (?, ?, ?, ?)`;
        const createValues = [
          student_cpf,
          student_name,
          fk_class_id,
          pictureBuffer,
        ];
        const [createResult] = await connection.execute(
          createQuery,
          createValues,
        );

        const newStudentId = createResult.insertId; // Pega o ID gerado pelo AUTO_INCREMENT

        // LOG: Criação
        await createLog(connection, "students", "INSERT", newStudentId, student_name, jwt_user_id);
      }

      await connection.commit();
      return;
    } catch (error) {
      await connection.rollback();

      if (error.status) throw error;
      if (error.code === "ER_DUP_ENTRY") {
        throw { status: 409, message: "CPF já cadastrado." };
      }
      if (error.code === "ER_NO_REFERENCED_ROW_2") {
        throw { status: 404, message: "Turma não encontrada." };
      }
      throw { status: 500, message: "Erro interno do servidor." };
    } finally {
      connection.release();
    }
  }

  static async readAllStudents() {
    const query = `SELECT student_id, student_cpf, student_name, fk_class_id, student_picture FROM students WHERE is_active = 1`;

    try {
      const [students] = await connect.execute(query);
      return students.map(student => ({
        ...student,
        student_picture: student.student_picture ? student.student_picture.toString('base64') : null
      }));
    } catch (error) {
      if (error.status) throw error;
      throw { status: 500, message: "Erro interno no servidor." };
    }
  }

  static async readStudentByClassId(jwt_user_id, jwt_user_type, class_id) {

    let query;
    let params;

    if (jwt_user_type === "admin") {
      query = `
        SELECT
          st.student_id,
          st.student_cpf,
          st.student_name,
          st.fk_class_id,
          st.student_picture
        FROM students st
        WHERE st.is_active = 1 AND st.fk_class_id = ?
      `;
      params = [class_id];
    } else {
      query = `
        SELECT DISTINCT
          st.student_id,
          st.student_cpf,
          st.student_name,
          st.fk_class_id,
          st.student_picture
        FROM students st
        JOIN classes cl ON st.fk_class_id = cl.class_id
        JOIN courses co ON cl.fk_course_id = co.course_id
        JOIN users_courses uc ON co.course_id = uc.fk_course_id
        WHERE st.is_active = 1 
        AND st.fk_class_id = ?
        AND uc.fk_user_id = ?
      `;
      params = [class_id, jwt_user_id];
    }

    try {
      const [students] = await connect.execute(query, params);
      return students.map(student => ({
        ...student,
        student_picture: student.student_picture ? student.student_picture.toString('base64') : null
      }));
    } catch (error) {
      if (error.status) throw error;
      throw { status: 500, message: "Erro interno no servidor." };
    }
  }

  static async updateStudent(
    jwt_user_id,
    student_id,
    student_cpf,
    student_name,
    fk_class_id,
    student_picture,
  ) {
    const updates = [];
    const values = [];

    if (student_cpf) {
      updates.push("student_cpf = ?");
      values.push(student_cpf);
    }
    if (student_name) {
      updates.push("student_name = ?");
      values.push(student_name);
    }
    if (fk_class_id) { // Mudou de sala / Permuta
      updates.push("fk_class_id = ?");
      values.push(fk_class_id);
    }
    if (student_picture !== undefined) {
      let pictureBuffer = null;
      if (student_picture) {
        if (typeof student_picture === 'string') {
          const matches = student_picture.match(/^data:image\/([a-zA-Z+]+);base64,(.+)$/);
          if (matches && matches[2]) {
            pictureBuffer = Buffer.from(matches[2], 'base64');
          } else {
            pictureBuffer = Buffer.from(student_picture, 'base64');
          }
        } else if (Buffer.isBuffer(student_picture)) {
          pictureBuffer = student_picture;
        }
      }
      updates.push("student_picture = ?");
      values.push(pictureBuffer);
    }

    values.push(student_id);

    const query = `UPDATE students SET ${updates.join(", ")} WHERE student_id = ? AND is_active = 1`;
    const studentQuery = `SELECT student_name FROM students WHERE student_id = ? AND is_active = 1 LIMIT 1`

    const connection = await connect.getConnection();
    try {
      await connection.beginTransaction();

      if (fk_class_id) {
        const classVerify = `SELECT class_id FROM classes WHERE class_id = ? AND is_active = 1 LIMIT 1`;
        const [classCheck] = await connection.execute(classVerify, [fk_class_id]);
        if (classCheck.length === 0) {
          throw { status: 404, message: "Turma não encontrada." };
        }
      }

      const [studentResult] = await connection.execute(studentQuery, [student_id]);
      if (studentResult.length === 0) {
        throw { status: 404, message: "Aluno não encontrado." };
      }
      const old_name = studentResult[0].student_name;

      const [result] = await connection.execute(query, values);

      // LOG: Atualização
      const final_name = student_name || old_name;
      await createLog(connection, "students", "UPDATE", student_id, final_name, jwt_user_id);
      await connection.commit();
      return result;
    } catch (error) {
      await connection.rollback();

      if (error.status) throw error;
      if (error.code === "ER_DUP_ENTRY") {
        throw { status: 409, message: "CPF já registrado." };
      }
      if (error.code === "ER_NO_REFERENCED_ROW_2") {
        throw { status: 404, message: "Turma não encontrada." };
      }
      throw { status: 500, message: "Erro interno de servidor." };
    } finally {
      connection.release();
    }
  }

  static async deleteStudent(student_id, jwt_user_id) {
    const query = `UPDATE students SET is_active = 0 WHERE student_id = ? AND is_active = 1`;
    const studentQuery = `SELECT student_name FROM students WHERE student_id = ? AND is_active = 1`;

    const connection = await connect.getConnection();
    try {
      await connection.beginTransaction();

      const [studentResult] = await connection.execute(studentQuery, [student_id]);
      if (studentResult.length === 0) {
        throw { status: 404, message: "Aluno não encontrado." };
      }
      const student_name = studentResult[0].student_name;

      const [result] = await connection.execute(query, [student_id]);

      // LOG: Delete
      await createLog(connection, "students", "DELETE", student_id, student_name, jwt_user_id);

      await connection.commit();
      return result;
    } catch (error) {
      await connection.rollback();
      if (error.status) throw error;
      throw { status: 500, message: "Erro interno de servidor." };
    } finally {
      connection.release();
    }
  }
};
