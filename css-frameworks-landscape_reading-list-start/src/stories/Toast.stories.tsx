import type { Meta, StoryObj } from "@storybook/react-vite";

import Toast from "@/components/Toast";

const meta = {
  title: "Primitives/Toast",
  component: Toast,
  parameters: { docs: { story: { inline: false, height: "100px" } } },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithMessage: Story = { args: { message: "Book added." } };
