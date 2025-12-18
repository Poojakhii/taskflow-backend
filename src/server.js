const express = require("express");
const authController = require("./auth");

const app = express();
app.use(express.json());

app.post("/api/auth/register", authController.register);
app.post("/api/auth/login", authController.login);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

const authMiddleware = require("./middleware/authMiddleware");
const adminMiddleware = require("./middleware/adminMiddleware");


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

// Protected route example
app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "You accessed a protected route",
    user: req.user,
  });
});

app.get("/", (req, res) => {
  res.json({ message: "TaskFlow API is running" });
});

const taskController = require("./tasks");
//const authMiddleware = require("./middleware/authMiddleware");

// TASK ROUTES
app.post("/api/tasks", authMiddleware, taskController.createTask);
app.get("/api/tasks", authMiddleware, taskController.getTasks);
app.put("/api/tasks/:id", authMiddleware, taskController.updateTask);
app.delete("/api/tasks/:id", authMiddleware, taskController.deleteTask);


