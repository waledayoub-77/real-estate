"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function NewsDetailsPage() {
  const params = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    const loadItem = async () => {
      const response = await fetch("/api/news");
      const data = await response.json();
      const selected = (data.news || []).find((newsItem) => newsItem._id === params.id);
      setItem(selected || null);
    };

    if (params.id) {
      loadItem();
    }
  }, [params.id]);

  if (!item) {
    return <div className="mx-auto max-w-4xl px-4 py-14 text-slate-600">News not found.</div>;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <article className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <h1 className="text-3xl font-semibold text-slate-800">{item.title}</h1>
        <p className="mt-5 leading-8 text-slate-600">{item.content}</p>
      </article>
    </div>
  );
}
