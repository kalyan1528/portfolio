import nodemailer from "nodemailer";

export function createTransporter() {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    // In development we allow sending to be skipped — caller should handle it.
    console.warn("Gmail SMTP credentials not set — SMTP transporter will be unavailable.");
    return null;
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD
    }
  });
}

async function sendViaResend(ownerEmail, message) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const payloadOwner = {
    from: process.env.RESEND_FROM || `"Portfolio Contact" <${process.env.OWNER_EMAIL || ownerEmail}>`,
    to: ownerEmail,
    subject: `Portfolio message: ${message.subject}`,
    text: `Name: ${message.name}\nEmail: ${message.email}\nPhone: ${message.phone || "Not provided"}\n\n${message.message}`
  };

  const payloadUser = {
    from: process.env.RESEND_FROM || `"Jadpoad Kalyan" <${process.env.OWNER_EMAIL || ownerEmail}>`,
    to: message.email,
    subject: "Thanks for contacting Jadpoad Kalyan",
    text: `Hi ${message.name},\n\nThank you for reaching out. Your message has been received, and I will get back to you soon.\n\nRegards,\nJadpoad Kalyan`
  };

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payloadOwner)
    });

    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payloadUser)
    });

    return true;
  } catch (err) {
    console.error("Resend send failed:", err);
    return false;
  }
}

export async function sendContactEmails(message) {
  const ownerEmail = process.env.OWNER_EMAIL || "kalyanjadpoad@gmail.com";

  // Prefer Resend (API) when configured
  if (process.env.RESEND_API_KEY) {
    const ok = await sendViaResend(ownerEmail, message);
    if (ok) return;
  }

  const transporter = createTransporter();

  if (!transporter) {
    console.info("Skipping sending emails because no mail provider is configured.");
    return;
  }

  try {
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
  } catch (err) {
    console.error("Failed to send contact emails:", err && err.message ? err.message : err);
  }
}
