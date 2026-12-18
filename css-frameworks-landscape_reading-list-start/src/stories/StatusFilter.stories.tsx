import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";

import StatusFilter from "@/components/StatusFilter";

const meta = {
  title: "Components/StatusFilter",
  component: StatusFilter,
  args: { value: "all", onChange: () => {} },
  parameters: { docs: { story: { inline: false, height: "80px" } } },
  render: function Render(args) {
    const [, updateArgs] = useArgs();
    return <StatusFilter {...args} onChange={(value) => updateArgs({ value })} />;
  },
} satisfies Meta<typeof StatusFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {};
export const Reading: Story = { args: { value: "reading" } };
