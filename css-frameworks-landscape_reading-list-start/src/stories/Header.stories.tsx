import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import Header from "@/components/Header";

const meta = {
  title: "Patterns/Header",
  component: Header,
  args: {
    theme: "light",
    onToggleTheme: fn(),
    onAdd: fn(),
    addButtonRef: null,
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
