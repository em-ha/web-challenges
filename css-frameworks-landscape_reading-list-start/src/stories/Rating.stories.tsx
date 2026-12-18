import type { Meta, StoryObj } from "@storybook/react-vite";

import Rating from "@/components/Rating";

const meta = {
  title: "Primitives/Rating",
  component: Rating,
} satisfies Meta<typeof Rating>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NotRated: Story = { args: { rating: null } };
export const OneStar: Story = { args: { rating: 1 } };
export const FiveStars: Story = { args: { rating: 5 } };
