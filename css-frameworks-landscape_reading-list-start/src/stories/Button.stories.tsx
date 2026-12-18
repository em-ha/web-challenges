import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import Button from "@/components/Button";

const meta = {
  title: "Primitives/Button",
  component: Button,
  args: { children: "Save", onClick: fn() },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["primary", "secondary", "danger"],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** One main action per view. */
export const Primary: Story = { args: { variant: "primary" } };

/** The default, for every other action. */
export const Secondary: Story = { args: { children: "Cancel" } };

/** Only to confirm something destructive. */
export const Danger: Story = {
  args: { variant: "danger", children: "Delete" },
};

/** There is no disabled style yet, so this looks enabled. */
export const Disabled: Story = { args: { disabled: true } };
