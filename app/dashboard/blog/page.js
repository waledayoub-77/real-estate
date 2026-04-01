"use client";

import { useEffect, useState } from "react";

export default function DashboardBlogPage() {
  const [blogs, setBlogs] = useState([]);
  const [news, setNews] = useState([]);
  const [blogData, setBlogData] = useState({ title: "", content: "" });
  const [newsData, setNewsData] = useState({ title: "", content: "" });
  const [message, setMessage] = useState("");
  const [showBlogModal, setShowBlogModal] = useState(false);
  const [showNewsModal, setShowNewsModal] = useState(false);

  const loadData = async () => {
    const [blogsRes, newsRes] = await Promise.all([fetch("/api/blog"), fetch("/api/news")]);
    const blogsJson = await blogsRes.json();
    const newsJson = await newsRes.json();
    setBlogs(blogsJson.blogs || []);
    setNews(newsJson.news || []);
  };

  useEffect(() => {
    const init = async () => {
      await loadData();
    };

    init();
  }, []);

  const addBlog = async (event) => {
    event.preventDefault();
    const response = await fetch("/api/blog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(blogData),
    });
    const data = await response.json();
    setMessage(data.message || "Done.");
    if (response.ok) {
      setBlogData({ title: "", content: "" });
      loadData();
      setShowBlogModal(false);
    }
  };

  const addNews = async (event) => {
    event.preventDefault();
    const response = await fetch("/api/news", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newsData),
    });
    const data = await response.json();
    setMessage(data.message || "Done.");
    if (response.ok) {
      setNewsData({ title: "", content: "" });
      loadData();
      setShowNewsModal(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 md:grid-cols-2">
        <button
          onClick={() => setShowBlogModal(true)}
          className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700"
        >
          Add Blog (Popup)
        </button>
        <button
          onClick={() => setShowNewsModal(true)}
          className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700"
        >
          Add News (Popup)
        </button>
      </div>

      {showBlogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">Add Blog</h2>
              <button
                onClick={() => setShowBlogModal(false)}
                className="rounded-md bg-slate-100 px-3 py-1 text-sm text-slate-700 hover:bg-slate-200"
              >
                Close
              </button>
            </div>

            <form onSubmit={addBlog}>
              <input
                placeholder="Title"
                value={blogData.title}
                onChange={(event) => setBlogData({ ...blogData, title: event.target.value })}
                className="w-full rounded-lg border border-slate-300 px-4 py-2"
              />
              <textarea
                placeholder="Content"
                value={blogData.content}
                onChange={(event) => setBlogData({ ...blogData, content: event.target.value })}
                className="mt-3 w-full rounded-lg border border-slate-300 px-4 py-2"
              />
              <button className="mt-3 rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-700">Add Blog</button>
            </form>
          </div>
        </div>
      )}

      {showNewsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">Add News</h2>
              <button
                onClick={() => setShowNewsModal(false)}
                className="rounded-md bg-slate-100 px-3 py-1 text-sm text-slate-700 hover:bg-slate-200"
              >
                Close
              </button>
            </div>

            <form onSubmit={addNews}>
              <input
                placeholder="Title"
                value={newsData.title}
                onChange={(event) => setNewsData({ ...newsData, title: event.target.value })}
                className="w-full rounded-lg border border-slate-300 px-4 py-2"
              />
              <textarea
                placeholder="Content"
                value={newsData.content}
                onChange={(event) => setNewsData({ ...newsData, content: event.target.value })}
                className="mt-3 w-full rounded-lg border border-slate-300 px-4 py-2"
              />
              <button className="mt-3 rounded-lg bg-sky-600 px-4 py-2 text-white hover:bg-sky-700">Add News</button>
            </form>
          </div>
        </div>
      )}

      {message && <p className="text-sm text-slate-700">{message}</p>}

      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h3 className="font-semibold text-slate-800">Blogs</h3>
        <div className="mt-3 space-y-2">
          {blogs.map((item) => (
            <p key={item._id} className="rounded border border-slate-200 p-2 text-sm text-slate-700">
              {item.title}
            </p>
          ))}
        </div>

        <h3 className="mt-6 font-semibold text-slate-800">News</h3>
        <div className="mt-3 space-y-2">
          {news.map((item) => (
            <p key={item._id} className="rounded border border-slate-200 p-2 text-sm text-slate-700">
              {item.title}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
