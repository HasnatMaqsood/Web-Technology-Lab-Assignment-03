
const express = require('express');

const app = express();
const PORT = 3000;

// Middleware to receive JSON data
app.use(express.json());

// Serve frontend files
app.use(express.static('public'));

// Route to receive product details
app.post('/upload', (req, res) => {
    const { name, price, description } = req.body;

    res.json({
        message: 'Product uploaded successfully!',
        product: {
            name,
            price,
            description
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
