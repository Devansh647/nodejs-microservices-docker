const express = require('express');
const bodyParser = require('body-parser');
const amqp = require('amqplib');
const mongoose = require('mongoose');

const app = express();
const port = 3001;

// =========================
// Middleware
// =========================
app.use(bodyParser.json());

// =========================
// MongoDB Connection
// =========================
mongoose.connect('mongodb://mongo:27017/tasks')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => {
        console.error('Failed to connect to MongoDB:', err.message);
        process.exit(1);
    });

// =========================
// Mongoose Schema & Model
// =========================
const TaskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    userID: { type: String, required: true }
}, { timestamps: true });

const Task = mongoose.model('Task', TaskSchema);

// =========================
// RabbitMQ Globals
// =========================
let connection = null;
let channel = null;
const QUEUE = 'TASK_QUEUE';

// =========================
// RabbitMQ Connection Logic
// =========================
async function connectRabbitMQWithRetry(retries = 10, delay = 5000) {
    while (retries > 0) {
        try {
            console.log('Connecting to RabbitMQ...');
            connection = await amqp.connect('amqp://rabbitmq');
            channel = await connection.createChannel();

            await channel.assertQueue(QUEUE, { durable: true });
            console.log('Connected to RabbitMQ');

            connection.on('error', (err) => {
                console.error('RabbitMQ error:', err.message);
            });

            connection.on('close', async () => {
                console.error('RabbitMQ connection closed. Reconnecting...');
                connection = null;
                channel = null;
                await connectRabbitMQWithRetry();
            });

            return;
        } catch (err) {
            console.error('RabbitMQ connection failed:', err.message);
            retries--;
            console.log(`Retrying... Attempts left: ${retries}`);
            await new Promise(res => setTimeout(res, delay));
        }
    }

    console.error('Could not connect to RabbitMQ after multiple attempts.');
    process.exit(1);
}

// =========================
// Routes
// =========================

// Create Task & Publish Event
app.post('/tasks', async (req, res) => {
    const { title, description, userID } = req.body;

    if (!title || !description || !userID) {
        return res.status(400).json({
            error: 'Missing required fields'
        });
    }

    try {
        const task = new Task({ title, description, userID });
        await task.save();

        const message = {
            taskID: task._id,
            userID,
            title
        };

        if (!channel) {
            console.log('RabbitMQ channel missing. Reconnecting...');
            await connectRabbitMQWithRetry();
        }

        channel.sendToQueue(
            QUEUE,
            Buffer.from(JSON.stringify(message)),
            { persistent: true }
        );

        res.status(201).json({
            message: 'Task created successfully',
            task
        });

    } catch (err) {
        console.error('Task creation failed:', err.message);
        res.status(500).json({
            error: 'Internal server error'
        });
    }
});

// Get All Tasks
app.get('/tasks_user', async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (err) {
        res.status(500).json({
            error: 'Failed to fetch tasks'
        });
    }
});

// =========================
// Start Server
// =========================
async function startServer() {
    await connectRabbitMQWithRetry();
    app.listen(port, () => {
        console.log(`Task-Service running on port ${port}`);
    });
}

startServer();

// =========================
// Graceful Shutdown
// =========================
process.on('SIGINT', async () => {
    console.log('Shutting down gracefully...');
    if (channel) await channel.close();
    if (connection) await connection.close();
    process.exit(0);
});
    