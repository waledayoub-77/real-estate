"use client";

import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      const response = await fetch("/api/auth/me");
      if (!response.ok) return;
      const data = await response.json();
      setUser(data.user);
    };

    loadUser();
  }, []);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h1 className="text-2xl font-semibold text-slate-800">Welcome to Dashboard</h1>
      <p className="mt-2 text-slate-600">
        Logged in as: {user?.name || "..."} ({user?.role || "..."})
      </p>
      <p className="mt-4 text-sm text-slate-500">
        Use the menu to manage projects, content, and users.
      </p>
    </div>
  );
}
