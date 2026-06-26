import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Message } from "../models/Message.js";
import { requireAuth } from "../middleware/auth.js";

export const adminRouter = express.Router();

adminRouter.post("/admin/login", (req, res) => {
  const { username, password } = req.body;
  const passwordMatches = process.env.ADMIN_PASSWORD_HASH
    ? bcrypt.compareSync(String(password || ""), process.env.ADMIN_PASSWORD_HASH)
    : password === process.env.ADMIN_PASSWORD;

  if (username !== process.env.ADMIN_USERNAME || !passwordMatches) {
    return res.status(401).json({ message: "Invalid admin credentials." });
  }
  const jwtSecret = process.env.JWT_SECRET || "dev-jwt-secret";
  if (!process.env.JWT_SECRET) {
    console.warn("JWT_SECRET not set — using development default. Set JWT_SECRET in production.");
  }

  const token = jwt.sign({ username }, jwtSecret, { expiresIn: "8h" });
  res.json({ token });
});

adminRouter.get("/messages", requireAuth, async (_req, res, next) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    const total = await Message.countDocuments();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayCount = await Message.countDocuments({ createdAt: { $gte: today } });
    res.json({ messages, stats: { total, today: todayCount } });
  } catch (error) {
    next(error);
  }
});

adminRouter.delete("/messages/:id", requireAuth, async (req, res, next) => {
  try {
    await Message.findByIdAndDelete(req.params.id);
    res.json({ message: "Message deleted." });
  } catch (error) {
    next(error);
  }
});
