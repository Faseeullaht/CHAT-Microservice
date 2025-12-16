# 🧩 Microservices Chat Application

A **microservices-based real-time chat application** built using **Node.js, Express, Socket.IO, MongoDB, gRPC, and Docker**.  
The system demonstrates **service separation, secure authentication, inter-service communication**, and **containerized deployment**.

---

## 📌 Project Overview

This project consists of **two independent microservices**:

### 🔐 Authentication Service

- Handles user registration and login
- Issues and validates **JWT tokens**
- Hashes passwords using **bcrypt**
- Exposes a **gRPC endpoint** for token validation

### 💬 Chat Service

- Provides **real-time messaging** using WebSockets (Socket.IO)
- Persists messages in **MongoDB**
- Validates user identity via **gRPC call** to Auth Service

All services are **containerized** and orchestrated using **Docker Compose**.

---

## 🏗 Architecture

Client (Browser / Postman)
|
| REST (Login / Register)
v
+-------------------+

Auth Service
Express + JWT
MongoDB
gRPC Server
+-------------------+

markdown
Copy code
^
| gRPC (ValidateToken)
|
+-------------------+

Chat Service
Socket.IO
MongoDB
gRPC Client
+-------------------+

markdown
Copy code
|
v
MongoDB
yaml
Copy code

---

## 🧠 Key Design Decisions

### Microservices Architecture

Auth and Chat services are completely independent and can be scaled separately.

### Centralized Authentication

JWT validation is handled only by the Auth Service via **gRPC**, ensuring consistency and security.

### WebSocket Authentication at Handshake

Authentication is performed during the Socket.IO handshake to avoid per-message validation overhead.

### Docker Networking

Services communicate using **Docker service names** (e.g., `auth-service:50051`) instead of `localhost`.

### MVC Pattern

Both services follow the **Model–View–Controller (MVC)** structure for maintainability.

---

## 🛠 Tech Stack

| Layer            | Technology               |
| ---------------- | ------------------------ |
| Backend          | Node.js, Express         |
| Realtime         | Socket.IO                |
| Database         | MongoDB (Atlas / Docker) |
| Authentication   | JWT, bcrypt              |
| Inter-service    | gRPC                     |
| Containerization | Docker, Docker Compose   |

---

## 📂 Project Structure

microservices-chat/
├── auth-service/
│ ├── src/
│ │ ├── controllers/
│ │ ├── models/
│ │ ├── routes/
│ │ ├── grpc/
│ │ └── utils/
│ ├── Dockerfile
│ └── .env
│
├── chat-service/
│ ├── src/
│ │ ├── controllers/
│ │ ├── models/
│ │ ├── socket/
│ │ ├── grpc/
│ │ └── routes/
│ ├── Dockerfile
│ └── .env
│
└── docker-compose.yml

yaml
Copy code

---

## 🚀 How to Run the Application

### Prerequisites

- Docker Desktop
- Docker Compose

### ▶️ Start All Services

From the project root:

```bash
docker-compose up --build
This starts:

MongoDB

Auth Service (REST + gRPC)

Chat Service (WebSocket)

🔐 API Endpoints (Auth Service)
Register
bash
Copy code
POST http://localhost:3001/auth/register
json
Copy code
{
  "email": "test@mail.com",
  "password": "Password@123"
}
Login
bash
Copy code
POST http://localhost:3001/auth/login
Response:

json
Copy code
{
  "token": "JWT_TOKEN"
}
💬 Chat Service Usage
WebSocket Connection
arduino
Copy code
ws://localhost:3002
Browser Test (Recommended)
js
Copy code
const socket = io("http://localhost:3002", {
  auth: {
    token: "PASTE_JWT_HERE"
  }
});

socket.on("message", console.log);
socket.emit("message", "Hello from browser");
⚠️ Note: Postman supports raw WebSockets but does not fully implement the Socket.IO protocol.
Browser-based testing is recommended.

🧪 Logs & Debugging
View Logs
bash
Copy code
docker logs chat-service
docker logs auth-service
Follow Logs
bash
Copy code
docker logs -f chat-service
🔒 Security Considerations
Passwords are hashed using bcrypt

JWT secrets are stored in environment variables

Authentication logic is isolated in a dedicated service

gRPC is used only for internal service communication

🧠 Interview-Ready Explanation
“I designed the system using a microservices architecture where authentication is centralized.
The chat service authenticates users via gRPC during the WebSocket handshake.
Docker Compose orchestrates services and enables internal networking using service names instead of localhost.”

✅ Features Completed
✔ User registration & login

✔ JWT authentication

✔ gRPC token validation

✔ Real-time chat with WebSockets

✔ MongoDB persistence

✔ Dockerized microservices

✔ Docker Compose orchestration

📌 Future Improvements
API Gateway

Chat rooms & direct messaging

Message history pagination

Kubernetes deployment

Shared proto package versioning

🏁 Final Notes
This project focuses on architecture, security, and scalability rather than UI polish.
It is designed to demonstrate real-world backend engineering concepts.

🚀 Deployment
The application is containerized and designed to run via Docker Compose.
Due to free hosting limitations for gRPC and WebSockets, deployment is demonstrated locally.

markdown
Copy code

---

### ✅ What you should do now
1. Open **VS Code**
2. Open `README.md`
3. **Paste everything above**
4. Save ✔️

This README is **interview-grade, submission-ready, and professional**.

If you want next:
- `NEXT: README with frontend section`
- `NEXT: Docker Hub links section`
- `NEXT: Final submission checklist`

Just tell me 👍
```
