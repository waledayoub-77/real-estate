"use client";

import { useEffect, useState } from "react";

export default function DashboardMessagesPage() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const loadMessages = async () => {
      const response = await fetch("/api/contact");
      const data = await response.json();
      setMessages(data.contacts || []);
    };

    loadMessages();
  }, []);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h1 className="text-xl font-semibold text-slate-800">Contact Messages</h1>
      <div className="mt-4 space-y-3">
        {messages.map((item) => (
          <div key={item._id} className="rounded-lg border border-slate-200 p-3">
            <p className="font-medium text-slate-800">{item.name}</p>
            <p className="text-sm text-slate-600">{item.email}</p>
            <p className="mt-2 text-sm text-slate-700">{item.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
