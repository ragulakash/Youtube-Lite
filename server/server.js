require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { MongoMemoryServer } = require('mongodb-memory-server');

const videoRoutes = require('./routes/videoRoutes');
const youtubeRoutes = require('./routes/youtubeRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Database Connection
const startServer = async () => {
    let mongoUri = process.env.MONGO_URI;

    try {
        await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
        console.log('Connected to existing MongoDB');
    } catch (err) {
        console.log('Starting in-memory MongoDB...');
        try {
            const mongod = await MongoMemoryServer.create();
            mongoUri = mongod.getUri();
            await mongoose.connect(mongoUri);
            console.log('Connected to In-Memory MongoDB');
        } catch (memErr) {
            console.error('Failed to start MongoDB:', memErr);
        }
    }
};

startServer();

// Routes
app.get('/ping', (req, res) => res.send('pong'));
app.use('/api/videos', videoRoutes);
app.use('/api/youtube', youtubeRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
    console.error('Global Error Handler:', err);
    res.status(500).json({
        error: 'Internal Server Error',
        message: err.message
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
