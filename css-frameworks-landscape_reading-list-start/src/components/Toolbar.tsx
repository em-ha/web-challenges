import SearchField from "@/components/SearchField";
import StatusFilter from "@/components/StatusFilter";
import type { StatusFilter as StatusFilterValue } from "@/types";

type ToolbarProps = {
  query: string;
  status: StatusFilterValue;
  onQueryChange: (query: string) => void;
  onStatusChange: (status: StatusFilterValue) => void;
};

export default function Toolbar({
  query,
  status,
  onQueryChange,
  onStatusChange,
}: ToolbarProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <SearchField value={query} onChange={onQueryChange} />
      <StatusFilter value={status} onChange={onStatusChange} />
    </div>
  );
}
