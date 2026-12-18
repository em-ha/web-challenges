import type { Meta, StoryObj } from "@storybook/react-vite";

import StatusBadge from "@/components/StatusBadge";

const meta = {
  title: "Components/StatusBadge",
  component: StatusBadge,
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WantToRead: Story = { args: { status: "want-to-read" } };
export const Reading: Story = { args: { status: "reading" } };
export const Done: Story = { args: { status: "done" } };
