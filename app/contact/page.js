"use client";

import { useState } from "react";
import SectionTitle from "@/components/SectionTitle";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [message, setMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await response.json();
    setMessage(data.message || "Request sent.");

    if (response.ok) {
      setFormData({ name: "", email: "", message: "" });
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <SectionTitle title="Contact Us" subtitle="Have questions? Send us a message." />

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
      >
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(event) => setFormData({ ...formData, name: event.target.value })}
            className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-sky-500"
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(event) => setFormData({ ...formData, email: event.target.value })}
            className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-sky-500"
          />
          <textarea
            rows={5}
            placeholder="Message"
            value={formData.message}
            onChange={(event) => setFormData({ ...formData, message: event.target.value })}
            className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-sky-500"
          />
        </div>

        <button className="mt-4 rounded-lg bg-sky-600 px-4 py-2 text-white transition hover:bg-sky-700">
          Send Message
        </button>

        {message && <p className="mt-4 text-sm text-slate-700">{message}</p>}
      </form>
    </div>
  );
}
