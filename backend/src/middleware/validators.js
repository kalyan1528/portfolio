import validator from "validator";

export function validateContact(req, res, next) {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ message: "Name, email, subject, and message are required." });
  }

  if (!validator.isEmail(String(email))) {
    return res.status(400).json({ message: "A valid email address is required." });
  }

  next();
}
