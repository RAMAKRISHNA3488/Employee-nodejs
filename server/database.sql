CREATE DATABASE IF NOT EXISTS employee_db;

USE employee_db;

CREATE TABLE IF NOT EXISTS employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    position VARCHAR(255) NOT NULL,
    salary DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO employees (name, email, position, salary) VALUES 
('John Doe', 'john@example.com', 'Software Engineer', 80000.00),
('Jane Smith', 'jane@example.com', 'Product Manager', 95000.00),
('Alice Johnson', 'alice@example.com', 'Designer', 70000.00);
