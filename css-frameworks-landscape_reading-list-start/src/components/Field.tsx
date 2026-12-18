import type { ReactNode } from "react";

export const CONTROL_CLASSES =
  "w-full rounded-lg border border-line-control bg-control px-3 py-2 text-base text-fg";

type FieldProps = {
  label: string;
  children: ReactNode;
};

export default function Field({ label, children }: FieldProps) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium">
      {label}
      {children}
    </label>
  );
}
