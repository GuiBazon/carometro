const connect = require("../database/connect");
const createLog = require("../utils/createLog");

module.exports = class ClassService {
  
  static async createClass(class_name, course_id, jwt_user_id) {
    const formatted_class = String(class_name).trim().toUpperCase();

    if (formatted_class.length !== 2) {
      throw { status: 400, message: "O nome da sala deve conter dois dígitos (ex: 1C)" }
    }

    const connection = await connect.getConnection();
    try {
      await connection.beginTransaction();

      // Verifica se o curso existe e está ativo
      const checkCourseQuery = `SELECT course_name FROM courses WHERE course_id = ? AND is_active = 1 LIMIT 1`;
      const [courseResult] = await connection.execute(checkCourseQuery, [course_id]);
      
      if (courseResult.length === 0) {
        throw { status: 404, message: "O curso informado não existe ou está inativo." };
      }

      // Cria a turma vinculando ao fk_course_id
      const createQuery = `INSERT INTO classes (class_name, fk_course_id) VALUES (?, ?)`;
      const [result] = await connection.execute(createQuery, [formatted_class, course_id]);
      const newClassId = result.insertId; 

      // LOG: Criação da turma
      await createLog(connection, 'classes', 'INSERT', newClassId, formatted_class, jwt_user_id);

      await connection.commit();
      return newClassId;
    } catch (error) {
      await connection.rollback();
      if (error.status) throw error;
      throw { status: 500, message: "Erro ao criar a turma." };
    } finally {
      connection.release();
    }
  }

  static async readAllClasses() {
    const query = `
      SELECT 
        co.course_name,
        cl.class_id, 
        cl.class_name
      FROM courses co
      JOIN classes cl ON co.course_id = cl.fk_course_id
      WHERE co.is_active = 1 AND cl.is_active = 1
    `;

    try {
      const [classes] = await connect.execute(query);
      return classes; 
    } catch (error) {
      throw { status: 500, message: "Erro ao buscar as turmas do curso." };
    }
  }

  static async readClassesByIdUser(jwt_user_id) {
    const query = `
      SELECT
        co.course_name,
        cl.class_id, 
        cl.class_name
      FROM courses co
      JOIN classes cl ON co.course_id = cl.fk_course_id
      JOIN users_courses uc ON co.course_id = uc.fk_course_id
      WHERE co.is_active = 1 AND cl.is_active = 1 AND uc.fk_user_id = ?
    `;

    try {
      const [classes] = await connect.execute(query, [jwt_user_id]);
      return classes; 
    } catch (error) {
      throw { status: 500, message: "Erro ao buscar as turmas do curso." };
    }
  }

  static async readClassesByIdCourse(course_id) {
    const query = `
      SELECT 
        cl.class_id, 
        cl.class_name
      FROM courses co
      JOIN classes cl ON co.course_id = cl.fk_course_id
      WHERE co.is_active = 1 AND cl.is_active = 1 AND co.course_id = ?
    `;

    try {
      const [classes] = await connect.execute(query, [course_id]);
      return classes; 
    } catch (error) {
      throw { status: 500, message: "Erro ao buscar as turmas do curso." };
    }
  }

  static async updateClass(jwt_user_id, class_id, class_name) {
    const formatted_class = String(class_name).trim().toUpperCase();

    if (formatted_class.length !== 2) {
      throw { status: 400, message: "O nome da sala deve conter dois dígitos (ex: 1C)" }
    }

    const classQuery = `SELECT class_name FROM classes WHERE class_id = ? AND is_active = 1 LIMIT 1`;
    const query = `UPDATE classes SET class_name = ? WHERE class_id = ? AND is_active = 1`;
    
    const connection = await connect.getConnection();
    try {
      await connection.beginTransaction();

      const [classResult] = await connection.execute(classQuery, [class_id]);

      if (classResult.length === 0) {
        throw { status: 404, message: "Turma não encontrada." }
      }

      const [result] = await connection.execute(query, [formatted_class, class_id]);

      await createLog(connection, "classes", "UPDATE", class_id, formatted_class, jwt_user_id);

      await connection.commit();
      return result;
    } catch (error) {
      await connection.rollback();
      if (error.status) throw error;
      throw { status: 500, message: "Erro interno do servidor." }
    } finally {
      connection.release();
    }
  }

  static async deleteClass(jwt_user_id, class_id) {
    const classQuery = `SELECT class_name FROM classes WHERE class_id = ? AND is_active = 1 LIMIT 1`;
    const deleteQuery = `UPDATE classes SET is_active = 0 WHERE class_id = ? AND is_active = 1`;

    const connection = await connect.getConnection();
    try {
      await connection.beginTransaction();

      const [classResult] = await connection.execute( classQuery, [class_id]);
      if (classResult.length === 0) {
        throw { status: 404, message: "Turma não encontrada." };
      }
      const class_name = classResult[0].class_name;

      await connection.execute(deleteQuery, [class_id]);

      // LOG: Delete
      await createLog(connection, 'classes', 'DELETE', class_id, class_name, jwt_user_id);

      await connection.commit();
      return;
    } catch (error) {
      await connection.rollback();
      if (error.status) throw error;
      throw { status: 500, message: "Erro interno do servidor." };
    } finally {
      connection.release();
    }
  }
};