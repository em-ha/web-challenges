import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { books } from "./sampleBooks";

import BookList from "@/components/BookList";

const meta = {
  title: "Patterns/BookList",
  component: BookList,
  args: { books: books.slice(0, 3), onEdit: fn(), onDelete: fn() },
} satisfies Meta<typeof BookList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithBooks: Story = {};
export const Empty: Story = { args: { books: [] } };
