
const express = require('express');

const app = express();
const PORT = 3006;

// Navigation menu shared by all pages
function navigation() {
    return `
        <nav>
            <a href="/">Home</a> |
            <a href="/about">About</a> |
            <a href="/services">Services</a>
        </nav>
    `;
}

// Home route
app.get('/', (req, res) => {
    res.send(`
        <html>
        <body>
            ${navigation()}
            <h1>Welcome to Home Page</h1>
            <p>This is our website homepage.</p>
        </body>
        </html>
    `);
});

// About route
app.get('/about', (req, res) => {
    res.send(`
        <html>
        <body>
            ${navigation()}
            <h1>About Us</h1>
            <p>We are a web development team.</p>
        </body>
        </html>
    `);
});

// Services route
app.get('/services', (req, res) => {
    res.send(`
        <html>
        <body>
            ${navigation()}
            <h1>Our Services</h1>
            <p>We provide web development services.</p>
        </body>
        </html>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
