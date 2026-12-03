const express = require("express");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const { registerController, loginController, logoutController } = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const router = express.Router();
router.get("/me", authMiddleware, (req, res) => res.json({ user: req.user }));
router.post("/socket-token", authMiddleware, (req, res) => {
  const session = jwt.decode(req.cookies.token);
  const remaining = session.exp - Math.floor(Date.now() / 1000);
  if (remaining <= 0) return res.status(401).json({ message: "Session expired." });
  const sessionHash = crypto.createHash("sha256").update(req.cookies.token).digest("hex");
  const secret = crypto.createHmac("sha256", process.env.JWT_SECRET).update("socket-token").digest();
  const token = jwt.sign({ id: String(req.user._id), sessionHash }, secret, {
    expiresIn: Math.min(300, remaining), audience: "socket", issuer: "mern-backend",
  });
  res.set("Cache-Control", "no-store").json({ token });
});
router.post("/register", registerController);
router.post("/login", loginController);
router.post("/logout", authMiddleware, logoutController);

// The previous reset endpoint allowed anyone to change any user's password.
// Keep it unavailable until a verified, single-use reset flow is configured.
router.all(["/forgot-password", "/reset-password/:token", "/update-password/:id"], (req, res) => {
  res.status(503).json({ message: "Password reset is temporarily unavailable." });
});

module.exports = router;
