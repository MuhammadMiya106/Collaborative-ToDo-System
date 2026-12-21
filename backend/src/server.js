require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const connectDB = require('./config/db');

const app = express();

app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173'
}));

app.use(express.json({
    limit: '20kb'
}));

app.use('/api/auth', rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-7',
    legacyHeaders: false
}));

app.get('/api/health', (_req, res) => res.json({
    success: true,
    message: 'Collaborative To-Do API is running.'
}));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));

app.use((req, res) => res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
}));

app.use((error, _req, res, _next) => {
    console.error(error);

    if (error.name === 'ValidationError') {
        return res.status(400).json({
            success: false,
            message: Object.values(error.errors).map(e => e.message).join(' ')
        });
    }

    if (error.code === 11000) {
        return res.status(409).json({
            success: false,
            message: 'An account with this email already exists.'
        });
    }

    res.status(500).json({
        success: false,
        message: 'An unexpected server error occurred.'
    });
});

const PORT = process.env.PORT || 5000;

connectDB()
    .then(() => app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`)))
    .catch(error => {
        console.error('Database connection failed:', error.message);
        process.exit(1);
    });