"use client";

import { useEffect, useState } from "react";

export default function DashboardProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({ title: "", description: "", image: "", price: "" });
  const [message, setMessage] = useState("");
  const [showProjectModal, setShowProjectModal] = useState(false);

  const loadProjects = async () => {
    const response = await fetch("/api/projects");
    const data = await response.json();
    setProjects(data.projects || []);
  };

  useEffect(() => {
    const init = async () => {
      await loadProjects();
    };

    init();
  }, []);

  const createProject = async (event) => {
    event.preventDefault();
    setMessage("");

    const response = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await response.json();
    setMessage(data.message || "Done.");

    if (response.ok) {
      setFormData({ title: "", description: "", image: "", price: "" });
      loadProjects();
      setShowProjectModal(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-slate-800">Add Project</h2>
          <button
            onClick={() => setShowProjectModal(true)}
            className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700"
          >
            New Project
          </button>
        </div>
        {message && <p className="mt-3 text-sm text-slate-700">{message}</p>}
      </div>

      {showProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-800">Create Project</h3>
              <button
                onClick={() => setShowProjectModal(false)}
                className="rounded-md bg-slate-100 px-3 py-1 text-sm text-slate-700 hover:bg-slate-200"
              >
                Close
              </button>
            </div>

            <form onSubmit={createProject} className="grid gap-3">
              <input
                placeholder="Title"
                value={formData.title}
                onChange={(event) => setFormData({ ...formData, title: event.target.value })}
                className="rounded-lg border border-slate-300 px-4 py-2"
              />
              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(event) => setFormData({ ...formData, description: event.target.value })}
                className="rounded-lg border border-slate-300 px-4 py-2"
              />
              <input
                placeholder="Image URL"
                value={formData.image}
                onChange={(event) => setFormData({ ...formData, image: event.target.value })}
                className="rounded-lg border border-slate-300 px-4 py-2"
              />
              <input
                placeholder="Price (example: $350,000)"
                value={formData.price}
                onChange={(event) => setFormData({ ...formData, price: event.target.value })}
                className="rounded-lg border border-slate-300 px-4 py-2"
              />
              <button className="rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-700">Create</button>
            </form>
          </div>
        </div>
      )}

      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-xl font-semibold text-slate-800">Project List</h2>
        <div className="mt-4 space-y-3">
          {projects.map((project) => (
            <div key={project._id} className="rounded-lg border border-slate-200 p-3">
              <p className="font-medium text-slate-800">{project.title}</p>
              <p className="text-sm text-slate-600">{project.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
