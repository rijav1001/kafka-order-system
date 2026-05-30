const { Kafka } = require("kafkajs");

const kafka = new Kafka({
    clientId: "notification-service",
    brokers: ["localhost:9092"]
});

const consumer = kafka.consumer({
    groupId: "notification-group"
});

async function run() {
    await consumer.connect();

    await consumer.subscribe({
        topic: "orders-created",
        fromBeginning: true
    });

    console.log("Notification consumer running...");

    await consumer.run({
        eachMessage: async ({ message }) => {
            const order = JSON.parse(
                message.value.toString()
            );

            console.log(`Notification send for Order ${order.orderId}`);
        }
    });
}

run().catch(console.error);