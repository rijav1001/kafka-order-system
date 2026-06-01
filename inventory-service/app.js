const { Kafka } = require("kafkajs");

const kafka = new Kafka({
    clientId: "inventory-service",
    brokers: ["localhost:9092"]
});

const consumer = kafka.consumer({
    groupId: "inventory-group"
});

const producer = kafka.producer();

async function run() {
    await consumer.connect();
    await producer.connect();

    await consumer.subscribe({
        topic: "orders-created",
        fromBeginning: true
    });

    console.log("Inventory consumer running...");

    await consumer.run({
        eachMessage: async ({ message }) => {
            const order = JSON.parse(
                message.value.toString()
            );

            let retries = 3;

            while (retries > 0) {
                try {
                    // Simulated failure
                    if (order.item == "fail") {
                        throw new Error("Inventory service failed: Received invalid item");
                    }
                    console.log(`Inventory updated for ${order.item} with qty: ${order.quantity}`);
                    break;
                } catch (err) {
                    console.error("Processing failed");
                    retries--;
                    console.log(`Retries left: ${retries}`);

                    if (retries == 0) {
                        // Send failed event to DLQ
                    await producer.send({
                        topic: "orders-dlq",
                        messages: [{
                            value: JSON.stringify({
                                failedOrder: order,
                                reason: err.message
                            })
                        }]
                    });
                    console.log("Message sent to DLQ");
                    }
                }
            }
        }
    });
}

run().catch(console.error);