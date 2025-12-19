const db = require('../config/db');

// Get all employees
exports.getAllEmployees = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM employees');
        res.status(200).json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
};

// Get employee by ID
exports.getEmployeeById = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await db.query('SELECT * FROM employees WHERE id = ?', [id]);

        if (rows.length === 0) {
            return res.status(404).json({ error: 'Employee not found' });
        }

        res.status(200).json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
};

// Create new employee
exports.createEmployee = async (req, res) => {
    try {
        const { name, email, position, salary } = req.body;

        console.log('Received employee data:', { name, email, position, salary });

        // Basic validation
        if (!name || !email || !position || !salary) {
            console.log('Validation failed - missing fields');
            return res.status(400).json({ error: 'Please provide all fields' });
        }

        const sql = 'INSERT INTO employees (name, email, position, salary) VALUES (?, ?, ?, ?)';
        console.log('Executing SQL:', sql);
        const [result] = await db.query(sql, [name, email, position, salary]);

        console.log('Employee created successfully with ID:', result.insertId);
        res.status(201).json({ id: result.insertId, name, email, position, salary });
    } catch (err) {
        console.error('Error creating employee:', err);
        console.error('Error details:', {
            message: err.message,
            code: err.code,
            sqlMessage: err.sqlMessage
        });
        res.status(500).json({
            error: 'Server Error',
            details: err.message
        });
    }
};

// Update employee
exports.updateEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, position, salary } = req.body;

        const sql = 'UPDATE employees SET name = ?, email = ?, position = ?, salary = ? WHERE id = ?';
        const [result] = await db.query(sql, [name, email, position, salary, id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Employee not found' });
        }

        res.status(200).json({ id, name, email, position, salary });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
};

// Delete employee
exports.deleteEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await db.query('DELETE FROM employees WHERE id = ?', [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Employee not found' });
        }

        res.status(200).json({ message: 'Employee deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
};
