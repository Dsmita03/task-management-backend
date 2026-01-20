import Task from "../models/Task.js";
import Project from "../models/Project.js";

// CREATE TASK
export const createTask = async (req, res) => {
  const { title, description, priority, assignedTo } = req.body;
  const { projectId } = req.params;

  const project = await Project.findById(projectId);
  if (!project)
    return res.status(404).json({ message: "Project not found" });

  // only project members can create tasks
  if (!project.members.includes(req.user.id))
    return res.status(403).json({ message: "Not allowed" });

  const task = await Task.create({
    title,
    description,
    priority,
    project: projectId,
    assignedTo
  });

  res.status(201).json(task);
};

// GET TASKS OF A PROJECT
export const getTasksByProject = async (req, res) => {
  const { status, priority } = req.query;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const skip = (page - 1) * limit;

  const filter = { project: req.params.projectId ,isDeleted: false};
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
    tasks
  });
};


// UPDATE TASK STATUS
export const updateTaskStatus = async (req, res) => {
  const { status } = req.body;
  const task = await Task.findById(req.params.taskId);

  if (!task)
    return res.status(404).json({ message: "Task not found" });

  // only assigned user can update
  if (task.assignedTo?.toString() !== req.user.id)
    return res.status(403).json({ message: "Not allowed" });

  task.status = status;
  await task.save();

  res.json(task);
};

// DELETE TASK
export const deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.taskId);
  if (!task)
    return res.status(404).json({ message: "Task not found" });

  task.isDeleted = true;
  await task.save();
  res.json({ message: "Task deleted" });
};
