# Nginx Reverse Proxy Lab

A hands-on learning project for understanding Nginx, reverse proxying, Docker networking, request forwarding, and CORS handling.

---

# What This Project Covers

This repository is built for learning how modern backend systems communicate using:

* Nginx
* Docker
* Reverse Proxy
* Request Forwarding
* CORS
* Docker Networking
* API Routing

The goal is to understand how requests flow between:

```text
Browser → Nginx → Backend API
```

---

# Tech Stack

* Nginx
* Docker
* Docker Compose
* Node.js
* Express.js

---

# Project Structure

```text
nginx-practice/
│
├── docker-compose.yml
│
├── nginx/
│   └── nginx.conf
│
├── backend/
│   ├── server.js
│   └── Dockerfile
│
└── frontend/
    └── index.html
```

---

# Concepts Covered

## 1. Running Nginx Inside Docker

Learn:

* Docker container basics
* Port mapping
* Volume mounting
* Custom Nginx configuration

Example:

```text
localhost:8080 → nginx-container:80
```

---

## 2. Reverse Proxy

Nginx forwards requests to backend services.

Flow:

```text
Browser
   ↓
Nginx
   ↓
Backend API
```

Example:

```nginx
location / {
    proxy_pass http://host.docker.internal:5000;
}
```

---

## 3. Request Forwarding

Learn how Nginx routes traffic to different endpoints.

Example:

```nginx
location /api/ {
    proxy_pass http://host.docker.internal:5000;
}

location /health {
    return 200 "Nginx healthy";
}
```

---

## 4. Docker Networking

Understand how containers communicate internally.

Learn:

* Container DNS
* host.docker.internal
* Internal networking
* Port exposure

---

## 5. CORS Handling

Understand why browsers block cross-origin requests.

Learn:

* What is an Origin
* Browser security model
* Access-Control-Allow-Origin
* Same-origin policy
* Preflight requests

Example:

```js
app.use(cors({
    origin: "http://127.0.0.1:8081"
}));
```

---

# Setup Instructions

## 1. Clone Repository

```bash
git clone <your-repo-url>
cd nginx-practice
```

---

## 2. Start Nginx Container

```bash
docker compose up --build
```

---

## 3. Open Browser

```text
http://localhost:8080
```

---

# Running Backend Locally

The backend API runs locally on port 5000.

Example:

```bash
node server.js
```

Nginx forwards requests using:

```nginx
proxy_pass http://host.docker.internal:5000;
```

---

# Example API Routes

| Route              | Description           |
| ------------------ | --------------------- |
| `/api/users`       | Returns users         |
| `/api/products`    | Returns products      |
| `/admin/dashboard` | Admin route           |
| `/health`          | Nginx health endpoint |

---

# Example Request Flow

## API Request

```text
Frontend
   ↓
Nginx Reverse Proxy
   ↓
Node.js Backend
   ↓
Response Returned
```

---

# Common Errors

## 502 Bad Gateway

Usually happens when:

* Backend server is not running
* Wrong port configured
* Invalid proxy_pass URL

---

## CORS Error

Usually happens when:

* Frontend origin is not allowed
* Missing Access-Control-Allow-Origin header

---

# Useful Docker Commands

## Start Containers

```bash
docker compose up
```

## Rebuild Containers

```bash
docker compose up --build
```

## Stop Containers

```bash
docker compose down
```

## View Running Containers

```bash
docker ps
```

---

# Learning Goals

This project is designed to build practical understanding of:

* How reverse proxies work
* How backend services communicate
* How production traffic routing works
* How Docker networking works
* How CORS behaves in browsers
* How frontend and backend integration happens

---

# Future Improvements

Planned additions:

* Load balancing
* HTTPS setup
* SSL certificates
* Rate limiting
* Microservices routing
* Authentication forwarding
* React frontend integration
* Logging and monitoring

---

# Why This Project Matters

Most modern production systems use:

* Nginx
* Reverse proxies
* API gateways
* Containerized services

This repository provides practical hands-on understanding of those concepts instead of only theoretical learning.

---

# License

This project is created for learning and educational purposes.
