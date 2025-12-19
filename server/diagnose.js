const mysql = require('mysql2/promise');
require('dotenv').config();

async function diagnoseDatabase() {
    try {
        // Create connection
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME || 'employee_db',
            port: process.env.DB_PORT || 3306
        });

        console.log('✅ Database connection successful!\n');

        // Check if employees table exists
        const [tables] = await connection.query(
            "SHOW TABLES LIKE 'employees'"
        );

        if (tables.length === 0) {
            console.log('❌ ERROR: employees table does NOT exist!');
            console.log('\nCreating employees table...\n');

            await connection.query(`
                CREATE TABLE employees (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    name VARCHAR(255) NOT NULL,
                    email VARCHAR(255) NOT NULL,
                    position VARCHAR(255) NOT NULL,
                    salary DECIMAL(10, 2) NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            `);

            console.log('✅ employees table created successfully!');
        } else {
            console.log('✅ employees table exists\n');
        }

        // Show table structure
        const [columns] = await connection.query('DESCRIBE employees');
        console.log('Table Structure:');
        console.table(columns);

        // Count existing employees
        const [count] = await connection.query('SELECT COUNT(*) as count FROM employees');
        console.log(`\nTotal employees in database: ${count[0].count}\n`);

        // Try to insert a test employee
        console.log('Testing employee insertion...');
        try {
            const testEmployee = {
                name: 'Test Employee',
                email: `test${Date.now()}@example.com`,
                position: 'Test Position',
                salary: 50000
            };

            const [result] = await connection.query(
                'INSERT INTO employees (name, email, position, salary) VALUES (?, ?, ?, ?)',
                [testEmployee.name, testEmployee.email, testEmployee.position, testEmployee.salary]
            );

            console.log(`✅ Test employee added successfully! ID: ${result.insertId}`);

            // Delete the test employee
            await connection.query('DELETE FROM employees WHERE id = ?', [result.insertId]);
            console.log('✅ Test employee deleted (cleanup)\n');
        } catch (insertError) {
            console.log('❌ Failed to insert test employee:');
            console.error(insertError.message);
        }

        await connection.end();
    } catch (error) {
        console.error('❌ Database Error:');
        console.error(error.message);
        if (error.code === 'ER_BAD_DB_ERROR') {
            console.log('\n⚠️  Database does not exist. Creating it...\n');
            try {
                const connection = await mysql.createConnection({
                    host: process.env.DB_HOST || 'localhost',
                    user: process.env.DB_USER || 'root',
                    password: process.env.DB_PASSWORD,
                    port: process.env.DB_PORT || 3306
                });

                await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'employee_db'}`);
                console.log('✅ Database created! Please run this script again.');
                await connection.end();
            } catch (createError) {
                console.error('Failed to create database:', createError.message);
            }
        }
    }
}

diagnoseDatabase();
