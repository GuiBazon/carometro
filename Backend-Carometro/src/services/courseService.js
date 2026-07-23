const connect = require("../database/connect");
const createLog = require("../utils/createLog");

module.exports = class CourseService {
  
  static async createCourse(course_name, jwt_user_id) {
    const connection = await connect.getConnection();
    try {
      await connection.beginTransaction();

      const createQuery = `INSERT INTO courses (course_name) VALUES (?)`;
      const [result] = await connection.execute(createQuery, [course_name]);
      const newCourseId = result.insertId; // Pega o ID gerado pelo AUTO_INCREMENT

      // LOG: Criação do curso
      await createLog(connection, 'courses', 'INSERT', newCourseId, course_name, jwt_user_id);

      await connection.commit();
      return newCourseId;
    } catch (error) {
      await connection.rollback();
      throw { status: 500, message: "Erro ao criar o curso." };
    } finally {
      connection.release();
    }
  }

  static async assignUsersToCourse(course_id, user_ids, jwt_user_id) {
    const connection = await connect.getConnection();
    try {
      await connection.beginTransaction();
      // Verifica se o curso existe e pega o nome para o Log
      const checkCourseQuery = `SELECT course_name FROM courses WHERE course_id = ? AND is_active = 1 LIMIT 1`;
      const [courseResult] = await connection.execute(checkCourseQuery, [course_id]);
      
      if (courseResult.length === 0) {
        throw { status: 404, message: "Curso não encontrado ou inativo." };
      }
      const course_name = courseResult[0].course_name;

      // Limpa as associações antigas deste curso (Delete)
      // Isso reflete exatamente se o usuário desmarcou alguém no frontend
      const deleteOldLinksQuery = `DELETE FROM users_courses WHERE fk_course_id = ?`;
      await connection.execute(deleteOldLinksQuery, [course_id]);

      // Insere as novas associações (Insert Bulk/Em massa)
      if (user_ids.length > 0) {
        // Cria os placeholders dinâmicos: "(?, ?), (?, ?), (?, ?)"
        const placeholders = user_ids.map(() => '(?, ?)').join(', ');
        
        // Monta os valores intercalando user_id e course_id
        const values = [];
        user_ids.forEach(userId => {
          values.push(userId, course_id);
        });

        const insertLinksQuery = `INSERT INTO users_courses (fk_user_id, fk_course_id) VALUES ${placeholders}`;
        await connection.execute(insertLinksQuery, values);
      }

      // LOG: Atualização de vínculos (usando UPDATE na tabela users_courses como representação)
      await createLog(
        connection, 
        'users_courses', 
        'UPDATE', 
        course_id, // Usando o ID do curso como target
        `Atribuição de usuários ao curso: ${course_name}`, 
        jwt_user_id
      );

      await connection.commit();
      return;
    } catch (error) {
      await connection.rollback();
      if (error.status) throw error;
      throw { status: 500, message: "Erro ao vincular usuários ao curso." };
    } finally {
      connection.release();
    }
  }

  static async readCoursesByIdUser(jwt_user_id) {
    const query = `
      SELECT c.course_id, c.course_name 
      FROM courses c
      INNER JOIN users_courses uc ON c.course_id = uc.fk_course_id
      WHERE uc.fk_user_id = ? AND c.is_active = 1
    `;

    try {
      const [courses] = await connect.execute(query, [jwt_user_id]);
      return courses; 
    } catch (error) {
      throw { status: 500, message: "Erro ao buscar os cursos do usuário." };
    }
  }

  static async readAllCourses(jwt_user_id) {
    const query = `SELECT course_id, course_name FROM courses WHERE is_active = 1`;

    try {
      const [courses] = await connect.execute(query, [jwt_user_id]);
      return courses; 
    } catch (error) {
      throw { status: 500, message: "Erro ao buscar os cursos do usuário." };
    }
  }

  static async updateCourse(jwt_user_id, course_id, course_name) {
    const query = `UPDATE courses SET course_name = ? WHERE course_id = ? AND is_active = 1`;
    const courseQuery = `SELECT course_name FROM courses WHERE course_id = ? AND is_active = 1 LIMIT 1`;

    const connection = await connect.getConnection();
    try {
      await connection.beginTransaction();

      const [courseResult] = await connection.execute(courseQuery, [course_id]);
      
      if (courseResult.length === 0) {
        throw { status: 404, message: "Curso não encontrado." };
      }

      const [result] = await connection.execute(query, [course_name, course_id]);

      // LOG: Atualização
      await createLog(connection, "courses", "UPDATE", course_id, course_name, jwt_user_id);

      await connection.commit();
      return result;
    } catch (error) {
      await connection.rollback();
      if (error.status) throw error;
      throw { status: 500, message: "Erro interno do servidor." };
    } finally {
      connection.release();
    }
  }

  static async deleteCourse(course_id, jwt_user_id) {
    const connection = await connect.getConnection();
    
    try {
      await connection.beginTransaction();

      const checkCourseQuery = `SELECT course_name FROM courses WHERE course_id = ? AND is_active = 1 LIMIT 1`;
      const [courseResult] = await connection.execute(checkCourseQuery, [course_id]);
      
      if (courseResult.length === 0) {
        throw { status: 404, message: "Curso não encontrado." };
      }
      const course_name = courseResult[0].course_name;

      // Soft Delete do Curso
      const disableCourseQuery = `UPDATE courses SET is_active = 0 WHERE course_id = ?`;
      await connection.execute(disableCourseQuery, [course_id]);

      // Soft Delete em Cascata das Turmas vinculadas a esse curso
      const disableClassesQuery = `UPDATE classes SET is_active = 0 WHERE fk_course_id = ? AND is_active = 1`;
      await connection.execute(disableClassesQuery, [course_id]);

      // LOG: Deleção do curso
      await createLog(connection, 'courses', 'DELETE', course_id, course_name, jwt_user_id);
      
      // LOG: Efeito cascata nas turmas
      await createLog(connection, 'classes', 'DELETE', course_id, `Cascata do curso: ${course_name}`, jwt_user_id);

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