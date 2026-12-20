
const express = require("express");
const Task = require("../models/Task");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// ========================================
// 1. CREATE TASK - POST /tasks
// ========================================

router.post("/", authMiddleware, async (req, res) => {
    try {
        const { title, description, dueDate, priority, status } =
            req.body || {};

        // Validate title
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        // Create new task
        const newTask = new Task({
            title,
            description,
            dueDate,
            priority,
            status,
            createdBy: req.userId
        });

        await newTask.save();

        return res.status(201).json({
            message: "Task created successfully",
            task: newTask
        });

    } catch (error) {
        if (error.name === "ValidationError" ||
            error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid task data"
            });
        }

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});


// ========================================
// 2. GET ALL TASKS - GET /tasks
// ========================================

router.get("/", authMiddleware, async (req, res) => {
    try {
        const { status, priority } = req.query;

        const filter = {
            createdBy: req.userId
        };

        // Filter by status
        if (status !== undefined) {
            if (!["Pending", "Completed"].includes(status)) {
                return res.status(400).json({
                    message: "Invalid status"
                });
            }

            filter.status = status;
        }

        // Filter by priority
        if (priority !== undefined) {
            if (!["Low", "Medium", "High"].includes(priority)) {
                return res.status(400).json({
                    message: "Invalid priority"
                });
            }

            filter.priority = priority;
        }

        const tasks = await Task.find(filter)
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Tasks retrieved successfully",
            tasks: tasks
        });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
});


// ========================================
// 3. GET TASK BY ID - GET /tasks/:id
// ========================================

router.get("/:id", authMiddleware, async (req, res) => {
    try {
        const taskId = req.params.id;

        const task = await Task.findOne({
            _id: taskId,
            createdBy: req.userId
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.status(200).json({
            message: "Task retrieved successfully",
            task: task
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});


// ========================================
// 4. UPDATE TASK - PUT /tasks/:id
// ========================================

router.put("/:id", authMiddleware, async (req, res) => {
    try {
        const taskId = req.params.id;

        const { title, description, dueDate, priority, status } =
            req.body || {};

        const updates = {};

        // Validate and update title
        if (title !== undefined) {
            if (typeof title !== "string" || !title.trim()) {
                return res.status(400).json({
                    message: "Task title is required"
                });
            }

            updates.title = title;
        }

        // Update only provided fields
        if (description !== undefined) {
            updates.description = description;
        }

        if (dueDate !== undefined) {
            updates.dueDate = dueDate;
        }

        if (priority !== undefined) {
            updates.priority = priority;
        }

        if (status !== undefined) {
            updates.status = status;
        }

        // Check whether any fields were provided
        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields to update"
            });
        }

        const updatedTask = await Task.findOneAndUpdate(
            {
                _id: taskId,
                createdBy: req.userId
            },
            { $set: updates },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.status(200).json({
            message: "Task updated successfully",
            task: updatedTask
        });

    } catch (error) {
        if (error.name === "CastError" ||
            error.name === "ValidationError") {
            return res.status(400).json({
                message: "Invalid task ID or task data"
            });
        }

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});


// ========================================
// 5. DELETE TASK - DELETE /tasks/:id
// ========================================

router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const taskId = req.params.id;

        const deletedTask = await Task.findOneAndDelete({
            _id: taskId,
            createdBy: req.userId
        });

        if (!deletedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

module.exports = router;

