
const express = require('express');

const app = express();
const PORT = 3007;

// Middleware to read form data sent through POST
app.use(express.urlencoded({ extended: true }));

// Display registration form
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// GET method: Receive data through query parameters
app.get('/register', (req, res) => {
    const name = req.query.name;
    const email = req.query.email;

    res.send(`
        <h2>Registration using GET</h2>
        <p>Name: ${name}</p>
        <p>Email: ${email}</p>
    `);
});

// POST method: Receive data through request body
app.post('/register', (req, res) => {
    const name = req.body.name;
    const email = req.body.email;

    res.send(`
        <h2>Registration using POST</h2>
        <p>Name: ${name}</p>
        <p>Email: ${email}</p>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
