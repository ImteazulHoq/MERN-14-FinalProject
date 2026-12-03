const bcrypt = require("bcrypt");
const crypto = require("crypto");
const cacheClient = require("../services/cache.services");
const UserModel = require("../models/user.model");

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 60 * 60 * 1000,
};

const registerController = async (req, res) => {
  try {
    const { fullName, username, mobile, password } = req.body;
    const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
    if (![fullName, username, mobile, password].every(value => typeof value === "string" && value.trim()) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8 || !/^\d{10}$/.test(mobile)) {
      return res.status(422).json({ message: "Enter a valid email, 10-digit mobile number and password of at least 8 characters." });
    }
    const existing = await UserModel.findOne({ $or: [{ email }, { mobile }, { username }] });
    if (existing) return res.status(409).json({ message: "Email, mobile number or username is already in use." });
    const user = await UserModel.create({ fullName: fullName.trim(), username: username.trim(), email, mobile, password });
    res.cookie("token", user.JWTTokenGeneration(), cookieOptions);
    return res.status(201).json({ message: "User registered successfully", user });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "Email, mobile number or username is already in use." });
    console.error("Registration error:", error.message);
    return res.status(500).json({ message: "Unable to register right now." });
  }
};

const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (typeof email !== "string" || typeof password !== "string") return res.status(400).json({ message: "Enter your email and password." });
    const identifier = email.trim();
    const user = await UserModel.findOne({ $or: [{ email: identifier.toLowerCase() }, { username: identifier }, { mobile: identifier }] });
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: "Invalid login details." });
    res.cookie("token", user.JWTTokenGeneration(), cookieOptions);
    return res.json({ message: "User logged in", user });
  } catch (error) {
    console.error("Login error:", error.message);
    return res.status(500).json({ message: "Unable to log in right now." });
  }
};

const logoutController = async (req, res) => {
  try {
    const sessionHash = crypto.createHash("sha256").update(req.cookies.token).digest("hex");
    const results = await cacheClient.multi()
      .set(req.cookies.token, "blacklisted", "EX", 3600)
      .set(`socket:revoked:${sessionHash}`, "blacklisted", "EX", 3600)
      .exec();
    if (!results || results.some(([error]) => error)) throw new Error("Could not revoke session");
    await cacheClient.publish("socket:logout", sessionHash);
    res.clearCookie("token", { httpOnly: cookieOptions.httpOnly, secure: cookieOptions.secure, sameSite: cookieOptions.sameSite });
    return res.json({ message: "Logged out" });
  } catch (error) {
    console.error("Logout error:", error.message);
    return res.status(503).json({ message: "Unable to log out right now." });
  }
};
module.exports = { registerController, loginController, logoutController };
