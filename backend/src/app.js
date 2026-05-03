const express = require('express');
const cors = require('cors');
const aiRoutes = require('./routes/ai.routes');
const authRoutes = require('./routes/auth.routes');
const historyRoutes = require('./routes/history.routes');

const app = express();

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

app.get('/', (req, res) => res.send('AI Code Reviewer API'));

app.use('/api/ai', aiRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/history', historyRoutes);

module.exports = app;