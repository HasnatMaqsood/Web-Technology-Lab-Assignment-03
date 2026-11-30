
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3003;

// Serve CSS and JavaScript files from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// Sample blog posts
const posts = [
    {
        id: 1,
        title: 'Learning Web Development',
        content: 'Web development involves creating websites using HTML, CSS, JavaScript and backend technologies.'
    },
    {
        id: 2,
        title: 'Introduction to Node.js',
        content: 'Node.js allows developers to run JavaScript outside the browser and build server-side applications.'
    },
    {
        id: 3,
        title: 'Getting Started with Express',
        content: 'Express is a Node.js framework used to create web servers and handle routes easily.'
    }
];

// Route 1: Homepage
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Route 2: Display an individual blog post
app.get('/post/:id', (req, res) => {

    // Get the post ID from the URL
    const postId = parseInt(req.params.id);

    // Find the post with the given ID
    const post = posts.find(p => p.id === postId);

    // Display message if post does not exist
    if (!post) {
        return res.status(404).send(`
            <h1>404 - Post Not Found</h1>
            <a href="/">Back to Home</a>
        `);
    }

    // Display the selected post
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>${post.title}</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container">
                <h1>${post.title}</h1>
                <p>${post.content}</p>
                <a href="/">Back to Home</a>
            </div>
        </body>
        </html>
    `);
});

// Route 3: Display the contact feedback form
app.get('/contact', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Contact Us</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container">
                <h1>Contact Us</h1>

                <form id="feedbackForm">
                    <label>Your Name:</label>
                    <input type="text" id="name" required>

                    <label>Your Feedback:</label>
                    <textarea id="feedback" required></textarea>

                    <button type="submit">Submit Feedback</button>
                </form>

                <p id="message"></p>
                <a href="/">Back to Home</a>
            </div>

            <script src="/script.js"></script>
        </body>
        </html>
    `);
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
