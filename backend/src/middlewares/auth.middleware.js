const UserModel = require("../models/user.model");
const cacheClient = require("../services/cache.services");
const jwt = require("jsonwebtoken");

const authMiddleware = async (req, res, next) => {
  const token = req.cookies?.token;
  if (!token) return res.status(401).json({ message: "Please log in." });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (await cacheClient.get(token)) return res.status(401).json({ message: "Session expired." });
    const user = await UserModel.findById(decoded.id);
    if (!user) return res.status(401).json({ message: "Session expired." });
    req.user = user;
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Session expired." });
    }
    console.error("Authentication unavailable:", error.message);
    return res.status(503).json({ message: "Authentication is temporarily unavailable." });
  }
};

module.exports = authMiddleware;
