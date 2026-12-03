const express = require("express");
const { registerController, loginController, logoutController } = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const router = express.Router();
router.get("/me", authMiddleware, (req, res) => res.json({ user: req.user }));
router.post("/register", registerController);
router.post("/login", loginController);
router.post("/logout", authMiddleware, logoutController);

// The previous reset endpoint allowed anyone to change any user's password.
// Keep it unavailable until a verified, single-use reset flow is configured.
router.all(["/forgot-password", "/reset-password/:token", "/update-password/:id"], (req, res) => {
  res.status(503).json({ message: "Password reset is temporarily unavailable." });
});

module.exports = router;
