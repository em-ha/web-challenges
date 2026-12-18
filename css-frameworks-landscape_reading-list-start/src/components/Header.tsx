import type { Ref } from "react";

import Button from "@/components/Button";
import ThemeToggle from "@/components/ThemeToggle";
import type { Theme } from "@/hooks/useTheme";

type HeaderProps = {
  theme: Theme;
  onToggleTheme: () => void;
  onAdd: () => void;
  addButtonRef: Ref<HTMLButtonElement>;
};

export default function Header({
  theme,
  onToggleTheme,
  onAdd,
  addButtonRef,
}: HeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-3xl font-bold">Reading List</h1>
      <div className="flex gap-2">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        <Button ref={addButtonRef} variant="primary" onClick={onAdd}>
          + Add book
        </Button>
      </div>
    </header>
  );
}
