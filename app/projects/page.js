"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const loadProjects = async () => {
      const response = await fetch("/api/projects");
      const data = await response.json();
      setProjects(data.projects || []);
    };

    loadProjects();
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <SectionTitle title="Projects" subtitle="Explore our available real estate projects." />

      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((project) => (
          <div key={project._id} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
            <img
              src={project.image}
              alt={project.title}
              className="h-44 w-full rounded-xl object-cover"
            />
            <h3 className="mt-4 text-lg font-semibold text-slate-800">{project.title}</h3>
            <p className="mt-2 line-clamp-2 text-sm text-slate-600">{project.description}</p>
            <p className="mt-3 font-medium text-sky-700">{project.price}</p>
            <Link
              href={`/projects/${project._id}`}
              className="mt-4 inline-block text-sm font-medium text-sky-700 hover:underline"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
