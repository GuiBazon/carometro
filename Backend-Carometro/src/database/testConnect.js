const connect = require("./connect");

module.exports = async function testConnect() {
  try {
    const query = `SELECT "Successfull connection" AS Message`;
    const [rows] = await connect.execute(query);
    console.log(rows[0].Message);
  } catch (error) {
    console.error("Connection not established", error);
  }
};
