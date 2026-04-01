export default function InfoCard({ title, children }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-md">
      <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
      <div className="mt-3 text-slate-600">{children}</div>
    </div>
  );
}
