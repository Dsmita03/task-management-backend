import Project from "../models/Project.js";

export const createProject = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    if (!name)
      return res.status(400).json({ message: "Project name is required" });

    const project = await Project.create({
      name,
      description,
      owner: req.user.id,
      members: [req.user.id],
    });

    res.status(201).json(project);
  } catch (err) {
    next(err);
  }
};

export const getMyProjects = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    const filter = {
      members: req.user.id,
      isDeleted: false,
    };

    const total = await Project.countDocuments(filter);

    const projects = await Project.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.json({
      page,
      totalPages: Math.ceil(total / limit),
      totalProjects: total,
      projects,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project)
      return res.status(404).json({ message: "Project not found" });

    if (project.owner.toString() !== req.user.id)
      return res.status(403).json({ message: "Not allowed" });

    project.isDeleted = true;
    await project.save();

    res.json({ message: "Project deleted" });
  } catch (err) {
    next(err);
  }
};
