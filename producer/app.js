const express = require("express");
const { Kafka } = require("kafkajs");

const app = express();

app.use(express.json());

const kafka = new Kafka({
    clientId: "order-api",
    brokers: ["localhost:9092"]
});

const producer = kafka.producer();

async function connectProducer() {
    try {
        await producer.connect();
        console.log("Kafka producer connected...");
    } catch (err) {
        console.error(err)
    }
}

connectProducer();

app.post("/order", async (req, res) => {
    try {
        const order = {
            orderId: Date.now(),
            ...req.body
        };

        await producer.send({
            topic: "orders-created",
            messages: [
                {
                    value: JSON.stringify(order)
                }
            ]
        });

        res.send({
            success: true,
            order
        });
    } catch (err) {
        console.error(err);
        res.status(500).send({
            error: "Failed producing event!"
        });
    }
});

app.listen(3000, () => {
    console.log("Producer listening on PORT 3000");
});