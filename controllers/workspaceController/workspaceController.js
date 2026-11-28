const User = require("../../models/User");
const { Workspace } = require("../../models/Workspace");

const createWorkspace = async (req, res) => {
  try {
    const userId = req.user.id;

    const { name, description } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }

    const workspace = await Workspace.create({
      name,
      description,
      owner: user._id,
    });

    return res.status(201).json({
      success: true,
      message: "Workspace created successfully",
      data: workspace,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getAllWorkspace = async (req,res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }

    const allWorkspaces = await Workspace.find({ owner: user._id });

    return res.status(200).json({ success: true, data: allWorkspaces });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = { createWorkspace, getAllWorkspace };
