const connect = require("../database/connect");

module.exports = class LogService {
  static async readAllLogs() {
    const query = `
      SELECT
        log.log_id,
        log.table_name, 
        log.action_type,
        log.target_id,
        log.target_name,
        log.fk_user_id AS responsible_id,
        u_responsible.user_name AS responsible_name,
        log.log_date 
      FROM system_logs log
      JOIN users u_responsible
        ON log.fk_user_id = u_responsible.user_id
      ORDER BY log_date DESC
    `;
    try {
      const [logs] = await connect.execute(query);
      return logs;
    } catch (error) {
      if (error.status) throw error;
      throw { status: 500, message: "Erro interno do servidor." };
    }
  }

  static async readLogsByTableName(table_name) {
    const query = `SELECT log_id, table_name, action_type, target_id, fk_user_id, log_date FROM system_logs WHERE table_name = ? ORDER BY log_date DESC`;
    try {
      const [logs] = await connect.execute(query, [table_name]);
      return logs;
    } catch (error) {
      if (error.status) throw error;
      throw { status: 500, message: "Erro interno do servidor." };
    }
  }
};
