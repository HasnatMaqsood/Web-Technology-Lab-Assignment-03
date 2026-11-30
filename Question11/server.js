
const express = require('express');

const app = express();
const PORT = 3011;

// Store request information for each IP
const requests = {};

// Rate limiting middleware
function rateLimiter(req, res, next) {

    const ip = req.ip;
    const currentTime = Date.now();

    // Create record for new IP
    if (!requests[ip]) {
        requests[ip] = [];
    }

    // Keep only requests from the last 10 seconds
    requests[ip] = requests[ip].filter(time =>
        currentTime - time < 10000
    );

    // Check request limit
    if (requests[ip].length >= 5) {
        return res.status(429).send(
            'Too Many Requests! Try again after 10 seconds.'
        );
    }

    // Record current request
    requests[ip].push(currentTime);

    next();
}

// Apply middleware to search route
app.get('/search', rateLimiter, (req, res) => {
    res.send('Search request successful!');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
