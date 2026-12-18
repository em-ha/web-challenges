import type { Meta, StoryObj } from "@storybook/react-vite";
import DialogDemo from "./DialogDemo";

import Dialog from "@/components/Dialog";

const meta = {
  title: "Primitives/Dialog",
  component: Dialog,
  args: { title: "Dialog title", onClose: () => {}, children: "Dialog content" },
  parameters: { docs: { story: { inline: false, height: "560px" } } },
  render: (args) => (
    <DialogDemo>
      {(close) => <Dialog {...args} onClose={close} />}
    </DialogDemo>
  ),
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {};
