import type { Meta, StoryObj } from "@storybook/react-vite";
import DialogDemo from "./DialogDemo";
import { books } from "./sampleBooks";

import BookFormDialog from "@/components/BookFormDialog";

const meta = {
  title: "Patterns/BookFormDialog",
  component: BookFormDialog,
  args: { onSave: () => {}, onClose: () => {} },
  parameters: { docs: { story: { inline: false, height: "560px" } } },
  render: (args) => (
    <DialogDemo>
      {(close) => (
        <BookFormDialog {...args} onSave={close} onClose={close} />
      )}
    </DialogDemo>
  ),
} satisfies Meta<typeof BookFormDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AddBook: Story = {};
export const EditBook: Story = { args: { book: books[0] } };
