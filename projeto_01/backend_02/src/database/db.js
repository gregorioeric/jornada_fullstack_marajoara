import mysql from "mysql2/promise";

const conn = mysql.createPool({
  host: "localhost",
  port: "3306",
  user: "root",
  password: "Gr3go0$6135@6491",
  database: "crud_nodejs_01",
  waitForConnections: true,
  connectionLimit: 10,
});

export default conn;
