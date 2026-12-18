import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import ThemeToggle from "@/components/ThemeToggle";

const meta = {
  title: "Components/ThemeToggle",
  component: ThemeToggle,
  args: { onToggle: fn() },
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The label follows the `theme` prop, not the Storybook theme button. */
export const InLightTheme: Story = { args: { theme: "light" } };
export const InDarkTheme: Story = { args: { theme: "dark" } };
