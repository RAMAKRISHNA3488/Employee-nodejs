const mysql = require('mysql2');
require('dotenv').config();

const connection = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'employee_db',
    port: process.env.DB_PORT || 3306
});

console.log('Testing DB Connection with:');
console.log('Host:', process.env.DB_HOST);
console.log('User:', process.env.DB_USER);
console.log('Port:', process.env.DB_PORT);
console.log('Database:', process.env.DB_NAME);

connection.connect((err) => {
    if (err) {
        console.error('CONNECTION FAILED:', err.message);
    } else {
        console.log('CONNECTION SUCCESSFUL!');
    }
    connection.end();
});
