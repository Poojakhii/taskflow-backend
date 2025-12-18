const express = require("express");
const cors = require("cors");

const authController = require("./auth");
const taskController = require("./tasks");
const authMiddleware = require("./middleware/authMiddleware");
const adminMiddleware = require("./middleware/adminMiddleware");

const app = express();

// MIDDLEWARES
// Allow all origins in production, or specific origins in development
const allowedOrigins = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:3001",
  "https://taskflow-backend-1-obgo.onrender.com",
  // Add your frontend deployment URL here if different from backend
];

app.use(cors({
  origin: function(origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1 || process.env.NODE_ENV === 'production') {
      callback(null, true);
    } else {
      callback(null, true); // Allow all origins for now
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());

// AUTH ROUTES
app.post("/api/auth/register", authController.register);
app.post("/api/auth/login", authController.login);

// PROFILE & ADMIN
app.get("/api/profile", authMiddleware, (req, res) => {
  res.json({
    userId: req.user.userId,
    email: req.user.email,
  });
});

app.get(
  "/api/admin/dashboard",
  authMiddleware,
  adminMiddleware,
  (req, res) => {
    res.json({ message: "Welcome Admin" });
  }
);

// TASK ROUTES
app.post("/api/tasks", authMiddleware, taskController.createTask);
app.get("/api/tasks", authMiddleware, taskController.getTasks);
app.put("/api/tasks/:id", authMiddleware, taskController.updateTask);
app.delete("/api/tasks/:id", authMiddleware, taskController.deleteTask);

// HEALTH CHECK
app.get("/", (req, res) => {
  res.json({ message: "TaskFlow API is running" });
});

// START SERVER (ALWAYS LAST)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
