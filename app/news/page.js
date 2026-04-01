"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";

export default function NewsPage() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    const loadNews = async () => {
      const response = await fetch("/api/news");
      const data = await response.json();
      setNews(data.news || []);
    };

    loadNews();
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <SectionTitle title="News" subtitle="Latest updates from our agency." />

      <div className="space-y-4">
        {news.map((item) => (
          <div key={item._id} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h3 className="text-xl font-semibold text-slate-800">{item.title}</h3>
            <p className="mt-2 line-clamp-2 text-slate-600">{item.content}</p>
            <Link href={`/news/${item._id}`} className="mt-3 inline-block text-sky-700 hover:underline">
              Read More
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
