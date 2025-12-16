# Node.js Microservices Architecture with Docker, RabbitMQ & MongoDB

A production-style **microservices architecture** built using **Node.js**, **Docker**, **RabbitMQ**, and **MongoDB**.  
This project demonstrates **service-to-service communication**, **asynchronous messaging**, **fault tolerance**, and **containerized deployment** using Docker Compose.

---

## 📌 Key Highlights

- Microservices-based backend architecture
- Asynchronous communication using RabbitMQ
- Dockerized services with Docker Compose
- MongoDB for persistent storage
- Retry & reconnection handling for service startup
- Clean separation of responsibilities between services

---

## 🏗️ Architecture Overview

Client
|
v
Task Service (Producer) ---> RabbitMQ Queue ---> Notification Service (Consumer)
|
v
MongoDB

### Services
| Service | Description |
|------|------------|
| **Task Service** | Handles task creation and publishes events to RabbitMQ |
| **Notification Service** | Consumes messages from RabbitMQ and processes notifications |
| **User Service** | Manages user-related operations |
| **RabbitMQ** | Message broker for async communication |
| **MongoDB** | NoSQL database for persistent data |

---

## 🧰 Tech Stack

- **Backend:** Node.js (Express)
- **Message Broker:** RabbitMQ
- **Database:** MongoDB
- **Containerization:** Docker & Docker Compose
- **Messaging Pattern:** Producer–Consumer
- **Language:** JavaScript

---

## 📂 Project Structure

nodejs-microservices/
│
├── docker-compose.yml
│
├── task-service/
│ ├── Dockerfile
│ ├── package.json
│ └── index.js
│
├── notification-service/
│ ├── Dockerfile
│ ├── package.json
│ └── index.js
│
├── user-service/
│ ├── Dockerfile
│ ├── package.json
│ └── index.js
│
└── README.md


---

## 🚀 How to Run the Project

### Prerequisites
- Docker
- Docker Compose

### Start all services
`bash
docker compose up --build

Stop services 
docker compose down

🌐 Service Ports
| Service              | Port    |
| -------------------- | ------- |
| User Service         | `3000`  |
| Task Service         | `3001`  |
| Notification Service | `3002`  |
| RabbitMQ UI          | `15672` |
| MongoDB              | `27017` |

🐰 RabbitMQ Management UI

URL: http://localhost:15672

Username: guest

Password: guest

You can monitor:

Queues

Message flow

Consumers

Exchanges

🔄 Message Flow Example

Client creates a task via Task Service

Task Service saves data to MongoDB

Task Service publishes a message to RabbitMQ

Notification Service consumes the message

Notification Service processes notification logic

🛡️ Reliability Features

Retry mechanism for RabbitMQ startup race conditions

Automatic reconnection on broker failure

Message acknowledgment (ack) handling

Service isolation via Docker containers

🧪 Sample API (Task Service)
Create Task
POST /tasks
Content-Type: application/json

{
  "title": "Docker Project",
  "description": "Microservices with RabbitMQ",
  "userID": "123"
}


📈 Why This Project Matters

This project demonstrates real-world backend skills such as:

Designing microservices

Using message brokers

Handling distributed system challenges

Container orchestration

Fault tolerance & resilience

Ideal for:

Backend Developer roles

DevOps / Cloud roles

Internship & entry-level software positions

👨‍💻 Author

Devansh
Backend Developer | Java, Node.js, Microservices
GitHub: https://github.com/Devansh647

License

This project is open-source and available for learning and demonstration purposes.


---

## ✅ Next recommendations (optional but powerful)

If you want, I can:
- Add an **architecture diagram**
- Add **Swagger/OpenAPI**
- Improve it for **ATS & recruiters**
- Convert this into a **resume project explanation**
- Add **CI/CD (GitHub Actions)**

Just tell me what you want next.
