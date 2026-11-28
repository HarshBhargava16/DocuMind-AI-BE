const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
require("dotenv").config();
const connectDB = require("./config/db");
const { userAuthRouter } = require("./routes/userAuth");
const { workspaceRouter } = require("./routes/workspace");

const app = express();
app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  message: "Too many requests. Please try again later.",
});

app.use("/api",limiter)

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api/v1/auth/user",userAuthRouter)
app.use("/api/v1/workspace",workspaceRouter)

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB()

    app.listen(PORT, () => {
        console.log(`DocuMind AI server running on port ${PORT}`);
    });
};

startServer();
