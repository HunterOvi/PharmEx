const mysql = require("mysql2/promise");

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "1234",
    database: "pharmex",
    port: 3306
});

module.exports = db;