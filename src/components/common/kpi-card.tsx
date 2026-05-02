export function KpiCard({ title, value, trend }: { title: string; value: string; trend: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs text-slate-500">{title}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
      <p className="mt-1 text-xs text-[#1A73E8]">{trend}</p>
    </div>
  );
}
