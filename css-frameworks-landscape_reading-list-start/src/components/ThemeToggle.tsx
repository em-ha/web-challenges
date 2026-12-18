import Button from "@/components/Button";
import type { Theme } from "@/hooks/useTheme";

type ThemeToggleProps = {
  theme: Theme;
  onToggle: () => void;
};

export default function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <Button onClick={onToggle}>
      {theme === "dark" ? "Light mode" : "Dark mode"}
    </Button>
  );
}
