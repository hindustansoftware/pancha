export function TopHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center gap-3 px-4 md:px-6">
        <div className="text-lg font-semibold text-[#1A73E8]">Pancha CRM</div>
        <div className="mx-auto w-full max-w-3xl">
          <input
            className="h-10 w-full rounded-full border border-slate-200 px-4 text-sm outline-none ring-[#1A73E8] focus:ring-2"
            placeholder="Search leads, customers, calls, tasks..."
          />
        </div>
        <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm">⌘K</button>
      </div>
    </header>
  );
}
