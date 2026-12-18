import type { Meta, StoryObj } from "@storybook/react-vite";
import { CONTROL_CLASSES } from "@/components/Field";

import Field from "@/components/Field";

const meta = {
  title: "Primitives/Field",
  component: Field,
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TextInput: Story = {
  args: { label: "Title", children: <input className={CONTROL_CLASSES} /> },
};

export const Select: Story = {
  args: {
    label: "Status",
    children: (
      <select className={CONTROL_CLASSES}>
        <option>Reading</option>
        <option>Done</option>
      </select>
    ),
  },
};

export const Textarea: Story = {
  args: {
    label: "Notes",
    children: <textarea rows={3} className={CONTROL_CLASSES} />,
  },
};
