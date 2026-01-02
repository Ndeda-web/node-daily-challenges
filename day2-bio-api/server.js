const express = require ('express');
const app = express();
const bioData = require('./bio.json');

const PORT = 8000

app.get('/', (req, res) => {
    res.send('<h1>Ndeda\'s Bio API</h1><p>Routes: /api/bio, /api/skills/:id, /api/skills/filter</p>');
});

app.get('/api/skills/:id', (req, res) => {
    const idFromUrl = req.params.id;
    const skill = bioData.skills.find(s => s.id === idFromUrl);

    if (skill) {
        res.json(skill);
    } else {
        res.status(404).json({ message: "Skill not found" });
    }
});

app.get('/api/skills/search/filter', (req, res) => {
    console.log("User is searching for:", req.query.level);
    const levelQuery = req.query.level;
    
    if (!levelQuery) {
        return res.status(400).json({ message: "Add ?level=Expert to the URL" });
    }

    const filtered = bioData.skills.filter(
        s => s.level.toLowerCase() === levelQuery.toLowerCase()
    );

    res.json(filtered);
});



app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});

