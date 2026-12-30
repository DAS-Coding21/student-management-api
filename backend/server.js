const express = require('express');
const app = express();
const studentRouter = require('./Routes/studentRoute');
const initializeDB = require('./config/database');
app.use(express.json());

// Updating function name
const initializeDBAndServer = async (req, res) => {
    try {

        const db = await initializeDB();

        // Middleware to attach database connection to each request
        app.use((req, res, next) =>{
            req.db = db;
            next();
        });

        app.use('/students', studentRouter);

        app.use((req, res, next) => {
            res.send("Server running successfully");
        })

        app.listen(3000, () => {
            console.log("Server is running on http://localhost:3000");
        });

    } catch (error) {
        console.log('Server initialization error:', error.message);
        process.exit(1);
    }
}

initializeDBAndServer()