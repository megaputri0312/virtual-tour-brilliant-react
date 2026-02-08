const express = require('express');
const path = require('path');

const app = express();
const PORT = 9090;

// Serve static files from React build
app.use(express.static(path.join(__dirname, '../dist')));
app.use('/assets', express.static(path.join(__dirname, '../public/assets')));

// API routes (if needed in future)
// app.use('/api', apiRouter);

// SPA fallback - all routes return index.html
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 Server running → http://localhost:${PORT}`);
});
