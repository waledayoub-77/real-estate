"use client";

import { useEffect, useState } from "react";

export default function DashboardInterestsPage() {
  const [interests, setInterests] = useState([]);

  useEffect(() => {
    const loadInterests = async () => {
      const response = await fetch("/api/interest");
      const data = await response.json();
      setInterests(data.interests || []);
    };

    loadInterests();
  }, []);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h1 className="text-xl font-semibold text-slate-800">Project Interests</h1>
      <div className="mt-4 space-y-3">
        {interests.map((item) => (
          <div key={item._id} className="rounded-lg border border-slate-200 p-3">
            <p className="font-medium text-slate-800">{item.name}</p>
            <p className="text-sm text-slate-600">{item.phone}</p>
            <p className="text-sm text-slate-600">Project ID: {item.projectId}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
