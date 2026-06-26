import validator from "validator";

export function validateContact(req, res, next) {
  const { name, email, subject, message, phone, honey } = req.body;

  // Honeypot field — if filled it's almost certainly a bot
  if (honey) {
    return res.status(400).json({ message: "Spam detected." });
  }

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ message: "Name, email, subject, and message are required." });
  }

  if (!validator.isEmail(String(email))) {
    return res.status(400).json({ message: "A valid email address is required." });
  }

  if (phone && !validator.isMobilePhone(String(phone), "any", { strictMode: false })) {
    return res.status(400).json({ message: "If provided, phone must be a valid phone number." });
  }

  if (String(name).length > 120 || String(subject).length > 180 || String(message).length > 5000) {
    return res.status(400).json({ message: "One or more fields exceed allowed length." });
  }

  next();
}
