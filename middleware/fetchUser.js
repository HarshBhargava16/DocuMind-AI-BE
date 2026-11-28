const jwt = require("jsonwebtoken");

const fetchUser = async (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Please authenticate using a valid token",
      });
    }

    const token = authHeader.split(" ")[1];

    const data = jwt.verify(token, process.env.JWT_SECRET);

    req.user = data;

    next();
  } catch (error) {
    console.log("JWT verification error:", error.message);

    return res.status(401).json({
      success: false,
      message: "Please authenticate using a valid token",
    });
  }
};

module.exports = fetchUser;