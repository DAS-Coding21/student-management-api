const express = require('express');
const app = express();

const initializeServer = async (req, res) => {
    try {
        app.listen(3000, () => {
            console.log("Server is running on http://localhost:3000");
        });

        app.use((req, res, next) => {
            res.send("Server running successfully");
        })

    } catch (error) {
        console.log('Server initialization error:', error.message);
        process.exit(1);
    }
}

initializeServer()