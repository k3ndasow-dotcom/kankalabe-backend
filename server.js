const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Simulation de base de données persistante (à remplacer par MongoDB/PostgreSQL plus tard)
let db = {
    projects: [],
    actions: [],
    messages: [],
    meetings: [],
    warnings: [],
    announcements: [],
    members: []
};

// --- AUTHENTIFICATION / MEMBRES ---
app.post('/auth/register', (req, res) => {
    const member = req.body;
    db.members.push(member);
    res.status(201).json(member);
});

// --- PROJETS ---
app.get('/projects', (req, res) => res.json(db.projects));
app.post('/projects', (req, res) => {
    const p = req.body;
    p.id = db.projects.length + 1;
    db.projects.push(p);
    res.status(201).json(p);
});

// --- MESSAGERIE ---
app.get('/messages', (req, res) => res.json(db.messages));
app.post('/messages', (req, res) => {
    const m = req.body;
    m.date = Date.now();
    db.messages.push(m);
    res.status(201).json(m);
});

// --- ACTIONS / AGENDA ---
app.get('/actions', (req, res) => res.json(db.actions));
app.post('/actions', (req, res) => {
    db.actions.push(req.body);
    res.status(201).json(req.body);
});

// --- RÉUNIONS (MEETINGS) & PV ---
app.get('/meetings', (req, res) => res.json(db.meetings));
app.post('/meetings', (req, res) => {
    const mt = req.body;
    mt.id = db.meetings.length + 1;
    db.meetings.push(mt);
    res.status(201).json(mt);
});

app.put('/meetings/:id/minutes', (req, res) => {
    const id = parseInt(req.params.id);
    const { minutes } = req.body;
    const meeting = db.meetings.find(m => m.id === id);
    if (meeting) {
        meeting.minutes = minutes;
        res.json(meeting);
    } else {
        res.status(404).send("Réunion non trouvée");
    }
});

// --- AVERTISSEMENTS (WARNINGS) ---
app.get('/warnings', (req, res) => res.json(db.warnings));
app.post('/warnings', (req, res) => {
    db.warnings.push(req.body);
    res.status(201).json(req.body);
});

// --- ANNONCES ---
app.get('/announcements', (req, res) => res.json(db.announcements));
app.post('/announcements', (req, res) => {
    const a = req.body;
    a.date = Date.now();
    db.announcements.push(a);
    res.status(201).json(a);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Serveur Kankalabé Connect actif sur le port ${PORT}`);
});
