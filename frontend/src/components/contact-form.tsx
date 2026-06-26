"use client";

import { FormEvent, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus("");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());

    try {
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to send message.");
      setStatus("Message sent successfully.");
      setSent(true);
      // prevent immediate duplicate sends — re-enable after 2 minutes
      setTimeout(() => setSent(false), 2 * 60 * 1000);
      event.currentTarget.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to send message.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.form
      onSubmit={submit}
      className="glass luxury-border grid gap-4 rounded-lg p-6"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {/* Honeypot field for bots (hidden from assistive tech) */}
      <input aria-hidden tabIndex={-1} autoComplete="off" name="honey" type="text" className="sr-only" />

      {["name", "email", "phone", "subject"].map((field) => (
        <label key={field} className="grid gap-2 text-sm font-medium text-slate-200">
          <span className="capitalize">{field}</span>
          <input
            required={field !== "phone"}
            type={field === "email" ? "email" : "text"}
            name={field}
            className="h-12 rounded-lg border border-white/10 bg-white/5 px-4 text-white outline-none transition focus:border-cyan"
          />
        </label>
      ))}
      <label className="grid gap-2 text-sm font-medium text-slate-200">
        <span>Message</span>
        <textarea
          required
          name="message"
          rows={5}
          className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-cyan"
        />
      </label>
      <Button disabled={loading} type="submit" variant="gold">
        <Send className="h-4 w-4" />
        {loading ? "Sending..." : sent ? "Sent" : "Send Message"}
      </Button>
      {status ? (
        <p className="text-sm text-slate-300" role="status" aria-live="polite">
          {status}
        </p>
      ) : null}
    </motion.form>
  );
}
