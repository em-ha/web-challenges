import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";

import SearchField from "@/components/SearchField";

const meta = {
  title: "Components/SearchField",
  component: SearchField,
  args: { value: "", onChange: () => {} },
  render: function Render(args) {
    const [, updateArgs] = useArgs();
    return <SearchField {...args} onChange={(value) => updateArgs({ value })} />;
  },
} satisfies Meta<typeof SearchField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Filled: Story = { args: { value: "Dune" } };
