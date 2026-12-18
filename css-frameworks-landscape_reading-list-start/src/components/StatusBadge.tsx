import { STATUS_LABELS } from "@/books";
import type { Status } from "@/types";

const COLORS: Record<Status, string> = {
  "want-to-read": "bg-blue-100 text-blue-900 dark:bg-blue-900 dark:text-blue-100",
  reading: "bg-amber-100 text-amber-900 dark:bg-amber-900 dark:text-amber-100",
  done: "bg-green-100 text-green-900 dark:bg-green-900 dark:text-green-100",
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
