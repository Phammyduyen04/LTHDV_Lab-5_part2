const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const bcrypt = require('bcryptjs');
const router = express.Router();

// Register Route (Sign Up)
router.post('/register', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required' });
    }

    try {
        // Check if the username already exists
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ message: 'Username already exists' });
        }

        // Create a new user
        const newUser = new User({ username, password });
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});

// Login Route (Sign In)
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required' });
    }

    try {
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ message: 'Invalid username or password' });
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid username or password' });
        }

        // Create session and JWT token
        req.session.userId = user._id;
        const token = jwt.sign({ id: user._id }, 'secretKey', { expiresIn: '1h' });
        res.json({ token });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});

// Logout Route
router.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ message: 'Failed to logout' });
        }
        res.status(200).json({ message: 'Logged out successfully' });
    });
});

// Protected Route
router.get('/protected', (req, res) => {
    // Check if the user is authenticated using session or JWT
    if (!req.session.userId) {
        return res.status(401).json({ message: 'Unauthorized. Please login first.' });
    }

    res.status(200).json({ message: 'This is a protected route. Welcome!' });
});

router.get('/profile', async (req, res) => {
    // Check if the user is authenticated
    if (!req.session.userId) {
        return res.status(401).json({ message: 'Unauthorized. Please login first.' });
    }

    try {
        // Find the user by ID
        const user = await User.findById(req.session.userId).select('-password'); // Exclude password field
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Return the user's profile details
        res.status(200).json({
            username: user.username,
            name: user.name,
            email: user.email,
            bio: user.bio
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});
module.exports = router;
