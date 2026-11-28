const express = require("express");
const {
  createWorkspace,
  getAllWorkspace,
} = require("../controllers/workspaceController/workspaceController");
const fetchUser = require("../middleware/fetchUser");

const workspaceRouter = express.Router();

workspaceRouter.post("/create", fetchUser, createWorkspace);
workspaceRouter.get("/getAllWorkspace", fetchUser, getAllWorkspace);

module.exports = { workspaceRouter };
