import { StageColumn } from "@/components/pipeline/stage-column";

const stages = [
  "New Lead",
  "Contacted",
  "Interested",
  "Follow-up",
  "Qualified",
  "Proposal Sent",
  "Negotiation",
  "Payment Pending",
  "Won",
  "Lost",
];

export default function PipelinePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Sales Pipeline</h1>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {stages.map((stage) => (
          <StageColumn key={stage} stage={stage} count={0} />
        ))}
      </div>
    </div>
  );
}
