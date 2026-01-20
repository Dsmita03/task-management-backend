import Project from "../models/Project.js";

export const createProject = async (req, res) => {
  const { name, description } = req.body;

  const project = await Project.create({
    name,
    description,
    owner: req.user.id,
    members: [req.user.id]
  });

  res.status(201).json(project);
};

// export const getMyProjects = async (req, res) => {
//   const projects = await Project.find({
//     members: req.user.id
//   });

//   res.json(projects);
// };
export const getMyProjects = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const skip = (page - 1) * limit;

  const total = await Project.countDocuments({
    members: req.user.id
  });

  const projects = await Project.find({ members: req.user.id , isDeleted: false})
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  res.json({
    page,
    totalPages: Math.ceil(total / limit),
    totalProjects: total,
    projects
  });
};

export const deleteProject = async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project)
    return res.status(404).json({ message: "Project not found" });

  if (project.owner.toString() !== req.user.id)
    return res.status(403).json({ message: "Not allowed" });

  project.isDeleted = true;
  await project.save();

  res.json({ message: "Project deleted" });
};
