# TaskFlow – Full Stack Task Management App

TaskFlow is a full-stack task management application with a REST API backend and modern React frontend built with Next.js.

---

## Tech Stack

### Backend
- Node.js
- Express.js
- Prisma ORM
- SQLite (via Prisma)
- JWT (Authentication & Authorization)
- bcrypt (Password Hashing)

### Frontend
- Next.js 14 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Responsive Design

---

## Features

### Backend API
- User Registration & Login with JWT
- Role-based Authorization (User/Admin)
- Task CRUD Operations
- Protected Routes using Middleware
- Environment-based configuration

### Frontend UI
- Modern, responsive design with Tailwind CSS
- User authentication (Login/Register)
- Interactive task dashboard
- Real-time task management (Create, Update, Delete, Toggle)
- User profile page
- Protected routes and navigation
- Loading states and error handling
- Mobile-friendly interface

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

3. Start the backend server
```bash
node src/server.js
```

4. In a new terminal, start the frontend
```bash
npm run dev
```

The application will be available at:
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000`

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

## UI Pages

- **Home** (`/`) - Landing page with app overview
- **Login** (`/login`) - User authentication
- **Register** (`/register`) - User registration
- **Dashboard** (`/dashboard`) - Main task management interface
- **Profile** (`/profile`) - User profile information

## Development Notes

The frontend is built with modern React patterns using Next.js App Router, TypeScript for type safety, and Tailwind CSS for styling. The UI is fully responsive and includes proper error handling, loading states, and user feedback.
