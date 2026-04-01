"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function ProjectDetailsPage() {
  const params = useParams();
  const [project, setProject] = useState(null);
  const [interestData, setInterestData] = useState({ name: "", phone: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadProject = async () => {
      const response = await fetch("/api/projects");
      const data = await response.json();
      const selected = (data.projects || []).find((item) => item._id === params.id);
      setProject(selected || null);
    };

    if (params.id) {
      loadProject();
    }
  }, [params.id]);

  const submitInterest = async (event) => {
    event.preventDefault();
    setMessage("");

    const response = await fetch("/api/interest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...interestData, projectId: params.id }),
    });

    const data = await response.json();
    setMessage(data.message || "Request sent.");
    if (response.ok) {
      setInterestData({ name: "", phone: "" });
    }
  };

  if (!project) {
    return <div className="mx-auto max-w-5xl px-4 py-14 text-slate-600">Project not found.</div>;
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-4 py-14 md:grid-cols-2">
      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
        <img src={project.image} alt={project.title} className="h-72 w-full rounded-xl object-cover" />
        <h1 className="mt-4 text-2xl font-semibold text-slate-800">{project.title}</h1>
        <p className="mt-3 text-slate-600">{project.description}</p>
        <p className="mt-3 font-medium text-sky-700">{project.price}</p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-xl font-semibold text-slate-800">I am interested</h2>
        <p className="mt-2 text-sm text-slate-600">Leave your details and we will contact you.</p>

        <form onSubmit={submitInterest} className="mt-5 space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            value={interestData.name}
            onChange={(event) => setInterestData({ ...interestData, name: event.target.value })}
            className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-sky-500"
          />
          <input
            type="text"
            placeholder="Phone Number"
            value={interestData.phone}
            onChange={(event) => setInterestData({ ...interestData, phone: event.target.value })}
            className="w-full rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-sky-500"
          />
          <button className="rounded-lg bg-sky-600 px-4 py-2 text-white transition hover:bg-sky-700">
            Submit Interest
          </button>
        </form>

        {message && <p className="mt-4 text-sm text-slate-700">{message}</p>}
      </div>
    </div>
  );
}
