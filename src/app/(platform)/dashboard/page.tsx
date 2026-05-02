import { KpiCard } from "@/components/common/kpi-card";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Total Leads" value="12,840" trend="+8.2% this week" />
        <KpiCard title="Revenue" value="$1.24M" trend="+4.6% this month" />
        <KpiCard title="Conversion" value="21.8%" trend="+1.3 pts" />
        <KpiCard title="Open Follow-ups" value="94" trend="18 due today" />
      </section>
    </div>
  );
}
