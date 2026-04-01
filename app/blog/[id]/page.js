"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function BlogDetailsPage() {
  const params = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    const loadBlog = async () => {
      const response = await fetch("/api/blog");
      const data = await response.json();
      const selected = (data.blogs || []).find((item) => item._id === params.id);
      setBlog(selected || null);
    };

    if (params.id) {
      loadBlog();
    }
  }, [params.id]);

  if (!blog) {
    return <div className="mx-auto max-w-4xl px-4 py-14 text-slate-600">Blog not found.</div>;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <article className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <h1 className="text-3xl font-semibold text-slate-800">{blog.title}</h1>
        <p className="mt-5 leading-8 text-slate-600">{blog.content}</p>
      </article>
    </div>
  );
}
