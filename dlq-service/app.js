const { Kafka } = require("kafkajs");

const kafka = new Kafka({
    clientId: "dlq-service",
    brokers: ["localhost:9092"]
});

const consumer = kafka.consumer({
    groupId: "dlq-group"
});

async function run() {
    await consumer.connect();

    await consumer.subscribe({
        topic: "orders-dlq",
        fromBeginning: true
    });

    console.log("DLQ consumer running...");

    await consumer.run({
        eachMessage: async ({ message }) => {
            const failedMessage = JSON.parse(
                message.value.toString()
            );

            console.log("FAILED EVENT RECEIVED");
            console.log(failedMessage);
        }
    });
}

run().catch(console.error);