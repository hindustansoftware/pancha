const items = [
  "Dashboard",
  "Leads",
  "Pipeline",
  "Calls",
  "Tasks",
  "Customers",
  "Reports",
  "WhatsApp",
  "Team",
  "Settings",
];

export function SidebarNav() {
  return (
    <aside className="hidden w-56 shrink-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm lg:block">
      <nav className="space-y-1">
        {items.map((item) => (
          <button
            key={item}
            className="flex w-full items-center rounded-xl px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-50"
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}
