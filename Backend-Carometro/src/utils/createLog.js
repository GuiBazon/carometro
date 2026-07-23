module.exports = async function createLog(
  connection,
  table,
  action,
  target_id,
  target_name,
  responsible_id
) {
  const query = `
    INSERT INTO system_logs 
    (table_name, action_type, target_id, target_name, fk_user_id)
    VALUES (?, ?, ?, ?, ?)
  `;

  await connection.execute(query, [table, action, target_id, target_name, responsible_id]);
  console.log(`Log criado para a tabela: ${table}`)
};