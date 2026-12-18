import type { ComponentProps } from "react";

const VARIANTS = {
  primary:
    "bg-action text-on-solid hover:bg-action-hover",
  secondary:
    "border border-line bg-control text-fg-control hover:bg-control-hover",
  danger:
    "bg-danger text-on-solid hover:bg-danger-hover",
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof VARIANTS;
};

export default function Button({
  variant = "secondary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium ${VARIANTS[variant]}`}
      {...props}
    />
  );
}
