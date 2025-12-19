# Employee Management System

A full-stack Employee CRUD application built with Node.js, Express, MySQL, and React (Vite).

## Prerequisites

- Node.js installed
- MySQL installed and running

## Setup

### 1. Database

1. Create a MySQL database named `employee_db`.
2. Run the SQL script located at `server/database.sql` to create the table and seed initial data.
3. Update the `server/.env` file with your MySQL credentials (if they differ from default).

### 2. Backend (Server)

```bash
cd server
npm install
node index.js
```
The server will start on port 5000.

### 3. Frontend (Client)

```bash
cd client
npm install
npm run dev
```
The client will start on port 5173 (usually).

## Features

- **Create**: Add new employees.
- **Read**: View list of employees with search functionality.
- **Update**: Edit existing employee details.
- **Delete**: Remove employees.
- **Premium UI**: Modern dark theme with glassmorphism effects.
