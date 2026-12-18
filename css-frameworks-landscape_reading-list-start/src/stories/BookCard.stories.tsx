import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { books } from "./sampleBooks";

import BookCard from "@/components/BookCard";

const meta = {
  title: "Components/BookCard",
  component: BookCard,
  args: { book: books[0], onEdit: fn(), onDelete: fn() },
  render: (args) => (
    <ul className="max-w-sm">
      <BookCard {...args} />
    </ul>
  ),
} satisfies Meta<typeof BookCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Rated: Story = {};
export const NotRated: Story = { args: { book: books[2] } };
export const WithoutNotes: Story = { args: { book: books[1] } };
