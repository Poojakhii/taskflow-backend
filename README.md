# TaskFlow – Backend API

TaskFlow is a backend REST API built for managing users and tasks with secure
authentication and authorization.

This project was created as part of a backend development assessment.

---

## Tech Stack

- Node.js
- Express.js
- Prisma ORM
- SQLite (via Prisma)
- JWT (Authentication & Authorization)
- bcrypt (Password Hashing)
- Thunder Client / Postman (API Testing)

---

## Features

- User Registration
- User Login with JWT
- Role-based Authorization (User/Admin)
- Task CRUD Operations
- Protected Routes using Middleware
- Environment-based configuration
- Deployed backend API

---

## Project Structure

```
taskflow/
├── src/
│   ├── server.js
│   ├── auth.js
│   ├── tasks.js
│   ├── prisma.js
│   └── middleware/
│       ├── authMiddleware.js
│       └── adminMiddleware.js
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── package.json
├── README.md
└── .env.example
```

---

## Environment Variables

Create a `.env` file in the root directory:

```
DATABASE_URL=file:./dev.db
JWT_SECRET=your_secret_key
```

---

## How to Run the Project (Locally)

1. Install dependencies
```bash
npm install
```

2. Run database migrations
```bash
npx prisma migrate dev
```

3. Start the server
```bash
node src/server.js
```

Server will run on:
```
http://localhost:5000
```

---

## API Endpoints

### Authentication
- POST `/api/auth/register`
- POST `/api/auth/login`

### User
- GET `/api/profile` (Protected)

### Tasks (Protected)
- POST `/api/tasks`
- GET `/api/tasks`
- PUT `/api/tasks/:id`
- DELETE `/api/tasks/:id`

---

## Deployment

The backend API is deployed on Render.

Base URL:
```
https://taskflow-backendapi.onrender.com
```

Health check:
```
GET /
```

---

## UI Note

This project focuses on backend functionality only.
No frontend UI is implemented as the assessment requirements
were related to REST APIs, authentication, authorization,
and database integration.
