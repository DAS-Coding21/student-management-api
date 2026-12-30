// Configuring with database
const { open } = require('sqlite');
const sqlite3 = require('sqlite3');
const path = require('path');

let db;
const dbPath = path.join(__dirname, '../database/studentDetails.db');

// Initialize database using sqlite open method
const initializeDB = async () => {
    try {
        const db = await open({
            filename: dbPath,
            driver: sqlite3.Database
        })

        // Create student_details table if not present
        await db.exec(`
            CREATE TABLE IF NOT EXISTS student_details(
                student_id INTEGER PRIMARY KEY AUTOINCREMENT,
                name VARCHAR(100),
                course VARCHAR(50)
            );
        `);
        
        console.log('✅ Database connected and tables are ready.');
        return db
    } catch (error) {
        console.error('Database initialization error:', error.message);
        throw error;
    }
}

module.exports = initializeDB;