const express = require("express");
const {
  registerUser,
  loginUser,
} = require("../controllers/authController/authController");

const userAuthRouter = express.Router();

userAuthRouter.post("/register", registerUser);
userAuthRouter.post("/login", loginUser);

module.exports = { userAuthRouter };