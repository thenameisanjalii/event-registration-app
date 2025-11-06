const express=require('express');
const sqlite3=require('sqlite3').verbose();
const cors=require('cors');

const app = express();

app.use(cors());              
app.use(express.json());      

const db = new sqlite3.Database('./event.db', (err) => {
    if (err) {
        console.log('Database connection failed');
    } else {
        console.log('Database connected!');
    }
});

db.run(`
    CREATE TABLE IF NOT EXISTS attendees (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL
    )
`);

app.post('/api/register', (req, res) => {
    const name = req.body.name;
    const email = req.body.email;

    const sql = 'INSERT INTO attendees (name, email) VALUES (?, ?)';
    
    db.run(sql, [name, email], function(err) {
        if (err) {
            res.json({ error: 'Failed to register' });
        } else {
            res.json({ message: 'Registration successful!' });
        }
    });
});

app.get('/api/attendees', (req, res) => {
    const sql = 'SELECT * FROM attendees';
    
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.json({ error: 'Failed to get data' });
        } else {
            res.json(rows);
        }
    });
});
 
app.listen(5000, () => {
    console.log('Server started on http://localhost:5000');
});