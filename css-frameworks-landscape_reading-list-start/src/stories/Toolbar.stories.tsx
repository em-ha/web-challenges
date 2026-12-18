import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";

import Toolbar from "@/components/Toolbar";

const meta = {
  title: "Patterns/Toolbar",
  component: Toolbar,
  args: {
    query: "",
    status: "all",
    onQueryChange: () => {},
    onStatusChange: () => {},
  },
  parameters: { docs: { story: { inline: false, height: "140px" } } },
  render: function Render(args) {
    const [, updateArgs] = useArgs();
    return (
      <Toolbar
        {...args}
        onQueryChange={(query) => updateArgs({ query })}
        onStatusChange={(status) => updateArgs({ status })}
      />
    );
  },
} satisfies Meta<typeof Toolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
