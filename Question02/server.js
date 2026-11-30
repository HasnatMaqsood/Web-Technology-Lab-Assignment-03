
const express = require('express');

const app = express();
const PORT = 3001;

// Array containing posts
const posts = [
    { id: 1, title: 'Learning HTML', content: 'Introduction to HTML' },
    { id: 2, title: 'Learning CSS', content: 'Styling web pages' },
    { id: 3, title: 'Learning JavaScript', content: 'Programming for websites' },
    { id: 4, title: 'Learning jQuery', content: 'Simplifying JavaScript' },
    { id: 5, title: 'Learning Node.js', content: 'Server-side JavaScript' }
];

// Serve frontend files
app.use(express.static('public'));

// Route to send posts to the browser
app.get('/posts', (req, res) => {
    res.json(posts);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
