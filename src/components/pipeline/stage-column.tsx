import { motion } from "framer-motion";

export function StageColumn({ stage, count }: { stage: string; count: number }) {
  return (
    <motion.div layout className="min-w-64 rounded-2xl border border-slate-200 bg-slate-50 p-3">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-medium">{stage}</h3>
        <span className="rounded-full bg-white px-2 py-0.5 text-xs">{count}</span>
      </div>
      <div className="space-y-2">
        <div className="rounded-xl border border-slate-200 bg-white p-3 text-sm shadow-sm">Lead card</div>
      </div>
    </motion.div>
  );
}
