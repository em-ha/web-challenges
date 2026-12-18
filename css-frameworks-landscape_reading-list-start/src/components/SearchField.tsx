import { CONTROL_CLASSES } from "@/components/Field";

type SearchFieldProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchField({ value, onChange }: SearchFieldProps) {
  return (
    <input
      type="search"
      aria-label="Search by title"
      placeholder="Search by title..."
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={`${CONTROL_CLASSES} md:max-w-xs`}
    />
  );
}
