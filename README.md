# Kafka Order Processing System

A lightweight event-driven order processing system built using Apache Kafka (KRaft mode) and Node.js.

## Architecture

```text
Order API (Producer)
        ↓
 orders-created topic
        ↓
 ┌─────────────────────┬─────────────────────┬─────────────────────┐
 ↓                     ↓                     ↓
Inventory Consumer   Notification Consumer  Analytics Consumer
       ↓
   (Failure)
       ↓
 orders-dlq topic
       ↓
  DLQ Consumer
```

## Features

- Kafka Producer API
- Multiple Consumer Groups
- Inventory Processing
- Notification Processing
- Analytics Processing
- Retry Mechanism
- Dead Letter Queue (DLQ)
- Apache Kafka KRaft Mode
- Dockerized Kafka Setup

## Topics

- orders-created
- orders-dlq

## Tech Stack

- Node.js
- Express
- Apache Kafka
- KafkaJS
- Docker