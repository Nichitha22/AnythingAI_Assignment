const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const roleMiddleware = require("../middleware/role.middleware");

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require("../controllers/task.controller");

// CREATE
router.post("/", authMiddleware, createTask);

// READ
router.get("/", authMiddleware, getTasks);

// UPDATE
router.put("/:id", authMiddleware, updateTask);

// DELETE (ADMIN only)
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  deleteTask
);

module.exports = router;
