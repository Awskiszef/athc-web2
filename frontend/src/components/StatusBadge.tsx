import type { Project } from "@/data/site";

type StatusBadgeProps = {
  status: Project["status"];
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-200">
      {status}
    </span>
  );
}
