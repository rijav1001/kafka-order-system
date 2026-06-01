const { Kafka } = require("kafkajs");

const kafka = new Kafka({
    clientId: "analytics-service",
    brokers: ["localhost:9092"]
});

const consumer = kafka.consumer({
    groupId: "analytics-group"
});

let totalOrders = 0;

async function run() {
    await consumer.connect();

    await consumer.subscribe({
        topic: "orders-created",
        fromBeginning: true
    });

    console.log("Analytics consumer running...");

    await consumer.run({
        eachMessage: async ({ message }) => {
            const order = JSON.parse(
                message.value.toString()
            );

            totalOrders++;

            console.log(`Total orders processed: ${totalOrders}`);
            console.log(`Latest order: ${order}`);
        }
    });
}

run().catch(console.error);