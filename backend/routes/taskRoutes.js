const express = require("express");
const auth = require("../middleware/auth");

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const router = express.Router();

// 🔐 Apply authentication to all task routes
router.use(auth);

// 📌 Create task
router.post("/", createTask);

// 📌 Get all tasks (organization-based)
router.get("/", getTasks);

// 📌 Update task
router.put("/:id", updateTask);

// 📌 Delete task
router.delete("/:id", deleteTask);

module.exports = router;