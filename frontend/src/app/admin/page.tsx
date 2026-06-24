"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type Message = {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  createdAt: string;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function AdminPage() {
  const [token, setToken] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [stats, setStats] = useState({ total: 0, today: 0 });
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
    const response = await fetch(`${apiUrl}/api/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) {
      setError(data.message || "Login failed.");
      return;
    }
    localStorage.setItem("adminToken", data.token);
    setToken(data.token);
  }

  async function loadMessages(authToken = token) {
    const response = await fetch(`${apiUrl}/api/messages`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    const data = await response.json();
    if (response.ok) {
      setMessages(data.messages);
      setStats(data.stats);
    }
  }

  async function deleteMessage(id: string) {
    await fetch(`${apiUrl}/api/messages/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    setMessages((items) => items.filter((item) => item._id !== id));
  }

  useEffect(() => {
    const stored = localStorage.getItem("adminToken");
    if (stored) {
      setToken(stored);
      loadMessages(stored);
    }
  }, []);

  useEffect(() => {
    if (token) loadMessages(token);
  }, [token]);

  const filtered = useMemo(() => {
    const needle = query.toLowerCase();
    return messages.filter((item) =>
      [item.name, item.email, item.subject, item.message].join(" ").toLowerCase().includes(needle)
    );
  }, [messages, query]);

  if (!token) {
    return (
      <main className="grid min-h-screen place-items-center p-6">
        <form onSubmit={login} className="glass luxury-border grid w-full max-w-md gap-4 rounded-lg p-6">
          <h1 className="font-display text-3xl font-semibold">Admin Login</h1>
          <input name="username" required placeholder="Username" className="h-12 rounded-lg border border-white/10 bg-white/5 px-4" />
          <input name="password" required type="password" placeholder="Password" className="h-12 rounded-lg border border-white/10 bg-white/5 px-4" />
          <Button type="submit">Login</Button>
          {error ? <p className="text-sm text-red-300">{error}</p> : null}
        </form>
      </main>
    );
  }

  return (
    <main className="section-shell min-h-screen py-12">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-4xl font-semibold">Messages</h1>
          <p className="mt-2 text-slate-300">
            {stats.total} total messages, {stats.today} today, {filtered.length} visible
          </p>
        </div>
        <label className="relative">
          <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search messages" className="h-12 rounded-lg border border-white/10 bg-white/5 pl-10 pr-4" />
        </label>
      </div>
      <div className="mt-8 grid gap-4">
        {filtered.map((item) => (
          <article key={item._id} className="glass rounded-lg p-5">
            <div className="flex flex-col justify-between gap-3 md:flex-row">
              <div>
                <h2 className="text-xl font-semibold">{item.subject}</h2>
                <p className="text-sm text-slate-400">{item.name} | {item.email} | {item.phone || "No phone"}</p>
              </div>
              <Button onClick={() => deleteMessage(item._id)} variant="outline" size="sm">
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
            </div>
            <p className="mt-4 text-slate-300">{item.message}</p>
            <p className="mt-3 text-xs text-slate-500">{new Date(item.createdAt).toLocaleString()}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
