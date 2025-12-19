const axios = require('axios');

async function testAddEmployee() {
    try {
        console.log('Testing employee creation via API...\n');

        const employeeData = {
            name: 'Test User',
            email: 'testuser@example.com',
            position: 'Software Developer',
            salary: 75000
        };

        console.log('Sending POST request to http://localhost:5001/api/employees');
        console.log('Data:', employeeData);

        const response = await axios.post('http://localhost:5001/api/employees', employeeData);

        console.log('\n✅ SUCCESS!');
        console.log('Response:', response.data);
    } catch (error) {
        console.log('\n❌ FAILED!');
        if (error.response) {
            console.log('Status:', error.response.status);
            console.log('Error:', error.response.data);
        } else if (error.request) {
            console.log('No response received. Is the server running?');
            console.log('Error:', error.message);
        } else {
            console.log('Error:', error.message);
        }
    }
}

testAddEmployee();
