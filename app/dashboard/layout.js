import Link from "next/link";

const links = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/projects", label: "Projects" },
  { href: "/dashboard/blog", label: "Blog & News" },
  { href: "/dashboard/messages", label: "Messages" },
  { href: "/dashboard/interests", label: "Interests" },
  { href: "/dashboard/users", label: "Users" },
];

export default function DashboardLayout({ children }) {
  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-[220px_1fr]">
      <aside className="h-fit rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
        <h2 className="mb-3 text-lg font-semibold text-slate-800">Dashboard</h2>
        <nav className="space-y-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>

      <section>{children}</section>
    </div>
  );
}
