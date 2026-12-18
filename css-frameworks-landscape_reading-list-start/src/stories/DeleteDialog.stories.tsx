import type { Meta, StoryObj } from "@storybook/react-vite";
import DialogDemo from "./DialogDemo";
import { books } from "./sampleBooks";

import DeleteDialog from "@/components/DeleteDialog";

const meta = {
  title: "Patterns/DeleteDialog",
  component: DeleteDialog,
  args: {
    book: books[0],
    onConfirm: () => {},
    onClose: () => {},
    fallbackFocusRef: { current: null },
  },
  parameters: { docs: { story: { inline: false, height: "560px" } } },
  render: (args) => (
    <DialogDemo>
      {(close) => (
        <DeleteDialog {...args} onConfirm={close} onClose={close} />
      )}
    </DialogDemo>
  ),
} satisfies Meta<typeof DeleteDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Confirm: Story = {};
