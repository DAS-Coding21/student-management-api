const express = require('express');
const app = express();
const studentRouter = require('./Routes/studentRoute');
app.use(express.json());

const initializeServer = async (req, res) => {
    try {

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

initializeServer()