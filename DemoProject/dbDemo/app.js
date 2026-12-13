
const mysql = require('mysql2');
const prompt = require('prompt-sync')();

// Database connection
const db = mysql.createConnection({
    // host: 'localhost',   // Use for local development
    // host: 'host.docker.internal',   // Use for Docker container to Local DB
    // host: '172.17.0.2',   // Use for Docker container to Docker Container
    host: 'mysqldb',   // Use docker container name when running mysql in another container and using docker network
    user: 'root',
    password: 'password',
    database: 'demoDb',
    ssl: false,
    allowPublicKeyRetrieval: true
});

// Connect to database
db.connect((err) => {
    if (err) {
        console.log('Database connection failed:', err.message);
        return;
    }

    console.log('Connected to MySQL database!');

    // Create users table
    db.query(`
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255),
            email VARCHAR(255)
        )
    `, (err) => {
        if (err) {
            console.log('Table creation failed:', err.message);
            db.end();
            return;
        }

        console.log('Users table ready!');
        menu();
    });
});

// Display menu
function menu() {
    console.log('\n=================================');
    console.log('      USER MANAGEMENT SYSTEM');
    console.log('=================================');
    console.log('1. Add User');
    console.log('2. View All Users');
    console.log('3. View User By ID');
    console.log('4. Update User');
    console.log('5. Delete User');
    console.log('6. Exit');
    console.log('=================================');

    const choice = prompt('Enter your choice: ');

    switch (choice) {
        case '1':
            addUser();
            break;

        case '2':
            viewUsers();
            break;

        case '3':
            viewUserById();
            break;

        case '4':
            updateUser();
            break;

        case '5':
            deleteUser();
            break;

        case '6':
            console.log('Exiting application...');
            db.end();
            process.exit(0);
            break;

        default:
            console.log('Invalid choice! Try again.');
            menu();
    }
}

// 1. Add User
function addUser() {
    const name = prompt('Enter name: ');
    const email = prompt('Enter email: ');

    if (!name.trim() || !email.trim()) {
        console.log('Name and email are required!');
        return menu();
    }

    const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';

    db.query(sql, [name, email], (err, result) => {
        if (err) {
            console.log('Error adding user:', err.message);
        } else {
            console.log('User added successfully!');
            console.log('Generated User ID:', result.insertId);
        }

        menu();
    });
}

// 2. View All Users
function viewUsers() {
    const sql = 'SELECT * FROM users';

    db.query(sql, (err, results) => {
        if (err) {
            console.log('Error fetching users:', err.message);
        } else if (results.length === 0) {
            console.log('No users found!');
        } else {
            console.table(results);
        }

        menu();
    });
}

// 3. View User By ID
function viewUserById() {
    const id = prompt('Enter user ID: ');

    if (!/^\d+$/.test(id) || Number(id) < 1) {
        console.log('Please enter a valid user ID!');
        return menu();
    }

    const sql = 'SELECT * FROM users WHERE id = ?';

    db.query(sql, [id], (err, results) => {
        if (err) {
            console.log('Error fetching user:', err.message);
        } else if (results.length === 0) {
            console.log('User not found!');
        } else {
            console.table(results);
        }

        menu();
    });
}

// 4. Update User
function updateUser() {
    const id = prompt('Enter user ID to update: ');

    if (!/^\d+$/.test(id) || Number(id) < 1) {
        console.log('Please enter a valid user ID!');
        return menu();
    }

    const name = prompt('Enter new name: ');
    const email = prompt('Enter new email: ');

    if (!name.trim() || !email.trim()) {
        console.log('Name and email are required!');
        return menu();
    }

    const sql = 'UPDATE users SET name = ?, email = ? WHERE id = ?';

    db.query(sql, [name, email, id], (err, result) => {
        if (err) {
            console.log('Error updating user:', err.message);
        } else if (result.affectedRows === 0) {
            console.log('User not found!');
        } else {
            console.log('User updated successfully!');
        }

        menu();
    });
}

// 5. Delete User
function deleteUser() {
    const id = prompt('Enter user ID to delete: ');

    if (!/^\d+$/.test(id) || Number(id) < 1) {
        console.log('Please enter a valid user ID!');
        return menu();
    }

    const sql = 'DELETE FROM users WHERE id = ?';

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.log('Error deleting user:', err.message);
        } else if (result.affectedRows === 0) {
            console.log('User not found!');
        } else {
            console.log('User deleted successfully!');
        }

        menu();
    });
}
