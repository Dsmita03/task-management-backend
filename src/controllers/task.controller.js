import Task from "../models/Task.js";
import Project from "../models/Project.js";

// CREATE TASK
export const createTask = async (req, res, next) => {
  try {
    const { title, description, priority, assignedTo } = req.body;
    const { projectId } = req.params;

    if (!title)
      return res.status(400).json({ message: "Task title is required" });

    const project = await Project.findById(projectId);
    if (!project || project.isDeleted)
      return res.status(404).json({ message: "Project not found" });

    // Only project members can create tasks
    if (!project.members.map(id => id.toString()).includes(req.user.id))
      return res.status(403).json({ message: "Not allowed" });

    const task = await Task.create({
      title,
      description,
      priority,
      project: projectId,
      assignedTo,
    });

    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

// GET TASKS OF A PROJECT (with filters + pagination)
export const getTasksByProject = async (req, res, next) => {
  try {
    const { status, priority } = req.query;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    const filter = {
      project: req.params.projectId,
      isDeleted: false,
    };

    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    const total = await Task.countDocuments(filter);

    const tasks = await Task.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.json({
      page,
      totalPages: Math.ceil(total / limit),
      totalTasks: total,
      tasks,
    });
  } catch (err) {
    next(err);
  }
};

// UPDATE TASK STATUS
export const updateTaskStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!status)
      return res.status(400).json({ message: "Status is required" });

    const task = await Task.findById(req.params.taskId);
    if (!task || task.isDeleted)
      return res.status(404).json({ message: "Task not found" });

    // Only assigned user can update task
    if (task.assignedTo?.toString() !== req.user.id)
      return res.status(403).json({ message: "Not allowed" });

    task.status = status;
    await task.save();

    res.json(task);
  } catch (err) {
    next(err);
  }
};

// DELETE TASK (soft delete)
export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.taskId);
    if (!task || task.isDeleted)
      return res.status(404).json({ message: "Task not found" });

    task.isDeleted = true;
    await task.save();

    res.json({ message: "Task deleted" });
  } catch (err) {
    next(err);
  }
};
