const mysql = require('mysql2/promise');
require('dotenv').config();

async function setupDatabase() {
    let connection;

    try {
        // First, connect without specifying a database
        console.log('Connecting to MySQL...');
        connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD,
            port: process.env.DB_PORT || 3306
        });

        console.log('✅ Connected to MySQL\n');

        // Create database if it doesn't exist
        const dbName = process.env.DB_NAME || 'employee_db';
        console.log(`Creating database '${dbName}' if it doesn't exist...`);
        await connection.query(`CREATE DATABASE IF NOT EXISTS ${dbName}`);
        console.log('✅ Database ready\n');

        // Switch to the database
        await connection.query(`USE ${dbName}`);

        // Create employees table
        console.log('Creating employees table if it doesn\'t exist...');
        await connection.query(`
            CREATE TABLE IF NOT EXISTS employees (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL,
                position VARCHAR(255) NOT NULL,
                salary DECIMAL(10, 2) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('✅ Table ready\n');

        // Check if table has data
        const [rows] = await connection.query('SELECT COUNT(*) as count FROM employees');
        console.log(`Current number of employees: ${rows[0].count}\n`);

        if (rows[0].count === 0) {
            console.log('Adding sample employees...');
            await connection.query(`
                INSERT INTO employees (name, email, position, salary) VALUES 
                ('John Doe', 'john@example.com', 'Software Engineer', 80000.00),
                ('Jane Smith', 'jane@example.com', 'Product Manager', 95000.00),
                ('Alice Johnson', 'alice@example.com', 'Designer', 70000.00)
            `);
            console.log('✅ Sample employees added\n');
        }

        // Display table structure
        const [columns] = await connection.query('DESCRIBE employees');
        console.log('Table Structure:');
        console.table(columns.map(col => ({
            Field: col.Field,
            Type: col.Type,
            Null: col.Null,
            Key: col.Key,
            Default: col.Default
        })));

        console.log('\n✅ Database setup complete!');
        console.log('\nYou can now start the server with: npm start');

    } catch (error) {
        console.error('❌ Setup failed:');
        console.error(error.message);
        console.error('\nPlease check:');
        console.error('1. MySQL is running');
        console.error('2. Credentials in .env file are correct');
        console.error('3. User has permission to create databases');
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

setupDatabase();
