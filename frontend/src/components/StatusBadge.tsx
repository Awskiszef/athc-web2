import type { ProjectStatus } from "@/data/site";

type StatusBadgeProps = {
  status: ProjectStatus;
};

const statusLabels: Record<ProjectStatus, string> = {
  DRAFT: "Draft",
  IN_PRODUCTION: "In Production",
  LIVE: "Live",
  ARCHIVED: "Archived"
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-200">
      {statusLabels[status]}
    </span>
  );
}
