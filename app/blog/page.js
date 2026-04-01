"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const loadBlogs = async () => {
      const response = await fetch("/api/blog");
      const data = await response.json();
      setBlogs(data.blogs || []);
    };

    loadBlogs();
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <SectionTitle title="Blog" subtitle="Market tips and real estate insights." />

      <div className="space-y-4">
        {blogs.map((blog) => (
          <div key={blog._id} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h3 className="text-xl font-semibold text-slate-800">{blog.title}</h3>
            <p className="mt-2 line-clamp-2 text-slate-600">{blog.content}</p>
            <Link href={`/blog/${blog._id}`} className="mt-3 inline-block text-sky-700 hover:underline">
              Read More
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
