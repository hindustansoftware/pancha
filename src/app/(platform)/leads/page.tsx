export default function LeadsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Leads</h1>
      <div className="rounded-2xl border border-slate-200 p-4 shadow-sm">
        <div className="mb-4 flex flex-wrap gap-2">
          <input className="h-10 rounded-xl border border-slate-200 px-3" placeholder="Search leads" />
          <button className="rounded-xl border border-slate-200 px-3 py-2">Filters</button>
          <button className="rounded-xl bg-[#1A73E8] px-3 py-2 text-white">+ Add Lead</button>
        </div>
        <div className="overflow-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2">Name</th><th>Stage</th><th>Score</th><th>Owner</th><th>Last Touch</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-100"><td className="py-3">Acme Corp</td><td>Interested</td><td>78</td><td>Sarah</td><td>2h ago</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
