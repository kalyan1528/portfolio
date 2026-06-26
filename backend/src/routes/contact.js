import express from "express";
import { Message } from "../models/Message.js";
import { validateContact } from "../middleware/validators.js";
import { sendContactEmails } from "../config/mailer.js";

export const contactRouter = express.Router();

// Prevent duplicate messages: if identical message from same email within short window
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000; // 2 minutes

contactRouter.post("/contact", validateContact, async (req, res, next) => {
  try {
    console.log('Received contact POST from', req.ip, 'body keys:', Object.keys(req.body));
    const { email, subject, message: bodyMessage } = req.body;

    const since = new Date(Date.now() - DUPLICATE_WINDOW_MS);
    const duplicate = await Message.findOne({
      email: email.toLowerCase(),
      subject,
      message: bodyMessage,
      createdAt: { $gte: since }
    });

    if (duplicate) {
      return res.status(429).json({ message: "Duplicate submission detected. Please wait a moment before trying again." });
    }

    const message = await Message.create({
      ...req.body,
      ipAddress: req.ip
    });

    // fire-and-forget email sending; do not fail the request if email sending fails
    sendContactEmails(message).catch((err) => console.error("sendContactEmails error:", err));

    res.status(201).json({ message: "Message sent successfully." });
  } catch (error) {
    next(error);
  }
});
