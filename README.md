# Kafka Order Processing System

A lightweight event-driven order processing system built using Apache Kafka (KRaft mode), Node.js, Express, KafkaJS, and Docker.

This project demonstrates asynchronous communication between services using Kafka producers and multiple consumer groups, along with retry mechanisms and Dead Letter Queue (DLQ) handling.

---

# Architecture

```text
                  Order API (Producer)
                           |
                           v
                 orders-created topic
                           |
        -------------------------------------------------
        |                     |                        |
        v                     v                        v
Inventory Service    Notification Service    Analytics Service
        |
        | (processing failure)
        v
                 orders-dlq topic
                        |
                        v
                   DLQ Service
```

---

# Features

- Apache Kafka running in KRaft mode
- Kafka Producer API
- Multiple Kafka Consumer Groups
- Event-driven architecture
- Retry mechanism for failed events
- Dead Letter Queue (DLQ)
- Dockerized Kafka setup
- Asynchronous processing between services

---

# Tech Stack

- Node.js
- Express
- Apache Kafka
- KafkaJS
- Docker
- Docker Compose

---

# Project Structure

```text
kafka-order-system/

├── docker-compose.yml
├── README.md
├── .gitignore
│
├── order-api/
│   └── app.js
│
├── inventory-service/
│   └── app.js
│
├── notification-service/
│   └── app.js
│
├── analytics-service/
│   └── app.js
│
└── dlq-service/
    └── app.js
```

---

# Kafka Topics

| Topic | Purpose |
|------|------|
| orders-created | Main event topic for order creation |
| orders-dlq | Stores failed order events |

---

# Prerequisites

Install:

- Docker Desktop
- Node.js (v20+ recommended)
- Git

Verify:

```bash
docker --version
docker compose version
node -v
npm -v
```

---

# Running Kafka

Start Kafka:

```bash
docker compose up -d
```

Verify container:

```bash
docker ps
```

Expected:

```text
kafka   Up
```

---

# Create Kafka Topics

Create main topic:

```bash
docker exec kafka /opt/kafka/bin/kafka-topics.sh \
--create \
--topic orders-created \
--bootstrap-server localhost:9092
```

Create DLQ topic:

```bash
docker exec kafka /opt/kafka/bin/kafka-topics.sh \
--create \
--topic orders-dlq \
--bootstrap-server localhost:9092
```

Verify:

```bash
docker exec kafka /opt/kafka/bin/kafka-topics.sh \
--list \
--bootstrap-server localhost:9092
```

---

# Install Dependencies

Example:

```bash
cd order-api
npm install
```

Repeat for all services:

- order-api
- inventory-service
- notification-service
- analytics-service
- dlq-service

---

# Run Services

Open separate terminals.

Run Producer API:

```bash
cd order-api
node app.js
```

Run Inventory Service:

```bash
cd inventory-service
node app.js
```

Run Notification Service:

```bash
cd notification-service
node app.js
```

Run Analytics Service:

```bash
cd analytics-service
node app.js
```

Run DLQ Service:

```bash
cd dlq-service
node app.js
```

---

# Testing Producer API

Endpoint:

```text
POST http://localhost:3000/order
```

Sample request:

```json
{
   "item": "pizza",
   "quantity": 2
}
```

PowerShell example:

```powershell
Invoke-RestMethod `
-Uri "http://localhost:3000/order" `
-Method POST `
-ContentType "application/json" `
-Body '{"item":"pizza","quantity":2}'
```

---

# Failure Testing

Send:

```json
{
   "item": "fail",
   "quantity": 5
}
```

Flow:

```text
Inventory Failure
        |
        v
Retry Attempts
        |
        v
orders-dlq topic
        |
        v
DLQ Consumer
```

Expected logs:

```text
Retries left 2
Retries left 1
Retries left 0
Moved To DLQ
```

---

# Verify Kafka Messages Directly

Consume topic messages:

```bash
docker exec kafka /opt/kafka/bin/kafka-console-consumer.sh \
--topic orders-created \
--bootstrap-server localhost:9092 \
--from-beginning
```

DLQ messages:

```bash
docker exec kafka /opt/kafka/bin/kafka-console-consumer.sh \
--topic orders-dlq \
--bootstrap-server localhost:9092 \
--from-beginning
```

---

# Concepts Demonstrated

- Kafka Producers
- Kafka Consumers
- Consumer Groups
- Topic-based Messaging
- Event-driven Architecture
- Retry Mechanisms
- Dead Letter Queue Pattern
- KRaft Mode Kafka
- Asynchronous Processing

---

# Future Improvements

- Partitioning
- Offset Management
- Dockerize Services
- Monitoring with Kafka UI
- Schema Registry
- Kubernetes Deployment

# Screenshots

## Kafka Infrastructure

![Kafka Running](screenshots/kafka-running.png)

## Producer API

![Producer API](screenshots/order-api-success.png)

## Consumer Processing

![Consumers](screenshots/multi-consumer-flow.png)

## DLQ Handling

![DLQ](screenshots/dlq-processing.png)

## Topic Verification

![Topics](screenshots/topic-verification.png)