const connect = require("../database/connect");
const createLog = require("../utils/createLog");

module.exports = class IncidentService {
  static async createIncident(
    incident_type,
    incident_description,
    fk_student_id,
    jwt_user_id,
  ) {

    let description = incident_description || "Sem descrição."; // Valida se existe descrição

    // Create
    const query = `INSERT INTO incidents (incident_type, incident_description, fk_student_id, fk_user_id)
        VALUES (?, ?, ?, ?)`;
    const values = [incident_type, description, fk_student_id, jwt_user_id];

    // Validate student
    const studentQuery = `SELECT student_name FROM students WHERE student_id = ? AND is_active = 1 LIMIT 1`;

    const connection = await connect.getConnection();
    try {
      await connection.beginTransaction();

      const [studentResult] = await connection.execute(studentQuery, [fk_student_id]);
      if (studentResult.length === 0) {
        throw { status: 404, message: "Aluno não encontrado." }
      }
      const student_name = studentResult[0].student_name;

      const [result] = await connection.execute(query, values);
      const incident_id = result.insertId;

      const log_target_name = `${incident_type} - ${student_name}`;

      await createLog(connection, "incidents", "INSERT", incident_id, log_target_name, jwt_user_id );

      await connection.commit();
      return result;
    } catch (error) {
      await connection.rollback();
      if (error.status) throw error;
      if (error.code === "ER_NO_REFERENCED_ROW_2") {
        throw { status: 404, message: "Aluno não encontrado." };
      }
      throw { status: 500, message: "Erro interno de servidor." };
    } finally {
      connection.release();
    }
  }

  static async readAllIncidents() {
    const query = `
    SELECT
      i.incident_id,
      i.incident_type,
      i.incident_description,
      DATE_FORMAT(i.incident_date, '%d/%m/%Y %H:%i:%s') AS incident_date,
      i.fk_student_id AS student_id,
      s.student_name,
      i.fk_user_id AS user_id,
      u.user_name
    FROM incidents i
    JOIN students s ON i.fk_student_id = s.student_id
    JOIN users u ON i.fk_user_id = u.user_id`;
    try {
      const [incidents] = await connect.execute(query);
      return incidents;
    } catch (error) {
      if (error.status) throw error;
      throw { status: 500, message: "Erro interno de servidor." };
    }
  }

  static async readIncidentsByStudentId(student_id) {
    const query = `
    SELECT
      i.incident_id,
      i.incident_type,
      i.incident_description,
      DATE_FORMAT(i.incident_date, '%d/%m/%Y %H:%i:%s') AS incident_date,
      i.fk_student_id AS student_id,
      s.student_name,
      i.fk_user_id AS user_id,
      u.user_name
    FROM incidents i
    JOIN students s ON i.fk_student_id = s.student_id
    JOIN users u ON i.fk_user_id = u.user_id
    WHERE fk_student_id = ?`;
    try {
      const [incidents] = await connect.execute(query, [student_id]);
      return incidents;
    } catch (error) {
      if (error.status) throw error;
      throw { status: 500, message: "Erro interno de servidor." };
    }
  }

  static async updateIncident(
    incident_id,
    incident_type,
    incident_description,
    fk_student_id,
    jwt_user_id
  ) {
    const updates = [];
    const values = [];

    if (incident_type) {
      updates.push("incident_type = ?");
      values.push(incident_type);
    }
    if (incident_description !== undefined) {
      updates.push("incident_description = ?");
      values.push(incident_description || "Sem descrição.");
    }
    if (fk_student_id) {
      updates.push("fk_student_id = ?");
      values.push(fk_student_id);
    }

    values.push(incident_id);
    const query = `UPDATE incidents SET ${updates.join(", ")} WHERE incident_id = ?`;

    const connection = await connect.getConnection();
    try {
      await connection.beginTransaction();

      // Busca os dados atuais da ocorrência para garantir que ela existe e para montar o log
      const verifyIncidentQuery = `
        SELECT i.incident_type, s.student_name 
        FROM incidents i
        JOIN students s ON i.fk_student_id = s.student_id
        WHERE i.incident_id = ? LIMIT 1
      `;
      const [incidentResult] = await connection.execute(verifyIncidentQuery, [incident_id]);

      if (incidentResult.length === 0) {
        throw { status: 404, message: "Ocorrência não encontrada." };
      }

      const old_incident_type = incidentResult[0].incident_type;
      let final_student_name = incidentResult[0].student_name; // Começa com o nome atual

      if (fk_student_id) {
        const studentQuery = `SELECT student_name FROM students WHERE student_id = ? AND is_active = 1 LIMIT 1`; 
        const [studentResult] = await connection.execute(studentQuery, [fk_student_id]);

        if (studentResult.length === 0) {
          throw { status: 404, message: "ALuno não encontrado." }
        }
        final_student_name = studentResult[0].student_name; // Muda caso atualize
      }

      await connection.execute(query, values);

      // Construção do log
      const final_incident_type = incident_type || old_incident_type;
      const log_target_name = `${final_incident_type} - ${final_student_name}`;
      await createLog(connection, "incidents", "UPDATE", incident_id, log_target_name, jwt_user_id);

      await connection.commit();
      return;
    } catch (error) {
      await connection.rollback();
      if (error.status) throw error;
      if (error.code === "ER_NO_REFERENCED_ROW_2") {
        throw { status: 404, message: "Aluno não encontrado." };
      }
      throw { status: 500, message: "Erro interno do servidor." };
    } finally {
      connection.release();
    }
  }

  static async deleteIncident(incident_id, jwt_user_id) {
    const deleteQuery = `DELETE FROM incidents WHERE incident_id = ?`;

    const connection = await connect.getConnection();
    try {
      await connection.beginTransaction();

      // Dados de log
      const verifyQuery = `
        SELECT i.incident_type, s.student_name 
        FROM incidents i
        JOIN students s ON i.fk_student_id = s.student_id
        WHERE i.incident_id = ? LIMIT 1
      `;
      const [incidentResult] = await connection.execute(verifyQuery, [incident_id]);

      if (incidentResult.length === 0) {
        throw { status: 404, message: "Ocorrência não encontrada." };
      }

      const incident_type = incidentResult[0].incident_type;
      const student_name = incidentResult[0].student_name;
      const log_target_name = `${incident_type} - ${student_name}`;

      await connection.execute(deleteQuery, [incident_id]);

      // LOG: Delete
      await createLog(connection, "incidents", "DELETE", incident_id, log_target_name, jwt_user_id);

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
