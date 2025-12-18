import express from "express";
import Task from "../models/Task.js";

const router = express.Router();

// GET tasks by project ID
router.get("/:projectId", async (req, res) => {
  const tasks = await Task.find({ projectId: req.params.projectId });
  res.json(tasks);
});

// ADD task
router.post("/", async (req, res) => {
  const { projectId, title, description, deadline } = req.body;

  const task = await Task.create({
    projectId,
    title,
    description,
    deadline,
    status: "Todo",
  });

  res.json(task);
});

// UPDATE task status
router.put("/:id", async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(task);
});

export default router;
