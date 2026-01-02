const express = require ('express');
const app = express();
const bioData = require('./bio.json');

const PORT = 8000

app.get('/', (req, res) => {
    res.end('<h1>Welcome to my day 2 project</h>');
});

app.get('/api/bio.json', (req, res) => {
    res.json(bioData);
});

app.get('/status', (req, res) => {
    res.json({
        status: "Online",
        timestamp: new Date().toLocaleString(),
        message: "Day 2 Project is a success!"
    });
});

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});

