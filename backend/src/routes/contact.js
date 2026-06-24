import express from "express";
import { Message } from "../models/Message.js";
import { validateContact } from "../middleware/validators.js";
import { sendContactEmails } from "../config/mailer.js";

export const contactRouter = express.Router();

contactRouter.post("/contact", validateContact, async (req, res, next) => {
  try {
    const message = await Message.create({
      ...req.body,
      ipAddress: req.ip
    });

    await sendContactEmails(message);

    res.status(201).json({ message: "Message sent successfully." });
  } catch (error) {
    next(error);
  }
});
