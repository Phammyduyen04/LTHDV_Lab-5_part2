const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(session({
    secret: 'secretKey',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Set to true in production with HTTPS
}));

// Routes
app.use('/api/auth', authRoutes);

// Route mặc định cho trang chủ
app.get('/', (req, res) => {
    res.send('HELLO WORLD!');
});

// Kết nối MongoDB
mongoose.connect('mongodb://localhost:27017/loginApp')
    .then(() => {
        console.log('MongoDB connected');
        const port = 3000;
        app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
    })
    .catch(err => console.log(err));
