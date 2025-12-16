const express = require('express');
const app = express();
const port = 3000;
const bodyParser = require('body-parser');
const mongoose = require('mongoose');   // FIXED: Missing import

// Middleware
app.use(bodyParser.json());

// MongoDB Connection
mongoose.connect('mongodb://mongo:27017/users')
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.log('Failed to connect to MongoDB', err));

// Schema and Model
const schema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true }
});

const User = mongoose.model('User', schema);

// Routes
app.get('/get', (req, res) => {
    res.send('Hello World!');
});

app.get('/users', async (req, res) => {
    const users = await User.find();
    res.json(users);
});

app.post('/register', async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const user = new User({ name, email, password });
        await user.save();

        res.status(201).json({ 
            message: 'User registered successfully',
            user
        });
    } catch (err) {
        res.status(500).json({ 
            error: 'Something went wrong', 
            detail: err.message 
        });
    }
});

// Start Server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
