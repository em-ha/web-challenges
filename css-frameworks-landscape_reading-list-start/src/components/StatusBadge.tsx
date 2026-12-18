import { STATUS_LABELS } from "@/books";
import type { Status } from "@/types";

const COLORS: Record<Status, string> = {
  "want-to-read": "bg-status-want-to-read text-on-status-want-to-read",
  reading: "bg-status-reading text-on-status-reading",
  done: "bg-status-done text-on-status-done",
};

type StatusBadgeProps = { status: Status };

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`rounded-full px-2 py-1 text-xs font-semibold ${COLORS[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
