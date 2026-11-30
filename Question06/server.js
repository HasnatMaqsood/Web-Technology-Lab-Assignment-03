
const express = require('express');

const app = express();
const PORT = 3005;

// Sample products
const products = [
    { id: 1, name: 'Laptop', category: 'Electronics' },
    { id: 2, name: 'Mobile', category: 'Electronics' },
    { id: 3, name: 'Shirt', category: 'Clothing' },
    { id: 4, name: 'Shoes', category: 'Clothing' },
    { id: 5, name: 'Keyboard', category: 'Electronics' }
];

// Search route using query parameters
app.get('/search', (req, res) => {

    // Get values from URL
    const term = req.query.term || '';
    const category = req.query.category || '';

    // Filter products
    const results = products.filter(product => {
        return product.name.toLowerCase().includes(term.toLowerCase()) &&
               product.category.toLowerCase() === category.toLowerCase();
    });

    // Check if products are found
    if (results.length === 0) {
        return res.json({
            message: 'No matching products found'
        });
    }

    // Return matching products
    res.json(results);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
