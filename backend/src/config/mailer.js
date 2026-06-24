import nodemailer from "nodemailer";

export function createTransporter() {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    throw new Error("Gmail SMTP credentials are required.");
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD
    }
  });
}

export async function sendContactEmails(message) {
  const transporter = createTransporter();
  const ownerEmail = process.env.OWNER_EMAIL || "kalyanjadpoad@gmail.com";

  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
    to: ownerEmail,
    replyTo: message.email,
    subject: `Portfolio message: ${message.subject}`,
    text: `Name: ${message.name}\nEmail: ${message.email}\nPhone: ${message.phone || "Not provided"}\n\n${message.message}`
  });

  await transporter.sendMail({
    from: `"Jadpoad Kalyan" <${process.env.GMAIL_USER}>`,
    to: message.email,
    subject: "Thanks for contacting Jadpoad Kalyan",
    text: `Hi ${message.name},\n\nThank you for reaching out. Your message has been received, and I will get back to you soon.\n\nRegards,\nJadpoad Kalyan`
  });
}
