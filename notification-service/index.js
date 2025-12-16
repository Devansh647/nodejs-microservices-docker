const amqp = require('amqplib');

const QUEUE = 'TASK_QUEUE';
let connection;
let channel;
let reconnecting = false;

async function start() {
    if (reconnecting) return;
    reconnecting = true;

    try {
        connection = await amqp.connect('amqp://rabbitmq');
        channel = await connection.createChannel();

        await channel.assertQueue(QUEUE, { durable: true });

        console.log('Notification Service is listening to', QUEUE);

        channel.consume(QUEUE, (msg) => {
            if (!msg) return;

            try {
                const data = JSON.parse(msg.content.toString());
                console.log("Notification Service received data:", data);
                channel.ack(msg);
            } catch (err) {
                console.error("Invalid message:", err.message);
                channel.nack(msg, false, false); // discard bad message
            }
        });

        connection.on('close', () => {
            console.error("RabbitMQ connection closed. Reconnecting...");
            reconnecting = false;
            setTimeout(start, 3000);
        });

        connection.on('error', () => {
            // avoid duplicate reconnects
        });

    } catch (error) {   
        console.error('Failed to connect to RabbitMQ:', error.message);
        reconnecting = false;
        setTimeout(start, 3000);
    }
}

start();
