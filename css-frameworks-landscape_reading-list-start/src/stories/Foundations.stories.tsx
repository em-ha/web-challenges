import type { Meta, StoryObj } from "@storybook/react-vite";

// A hand-written record of the classes the components use.
// Update it when you change a colour, text style or shape.

const COLORS = {
  Action: [
    ["action", "bg-action"],
    ["action-hover", "bg-action-hover"],
  ],
  Danger: [
    ["danger", "bg-danger"],
    ["danger-hover", "bg-danger-hover"],
  ],
  Surfaces: [
    ["page", "bg-page"],
    ["card", "bg-card"],
    ["control", "bg-control"],
    ["control-hover", "bg-control-hover"],
    ["toast", "bg-toast"],
    ["overlay", "bg-overlay"],
  ],
  Text: [
    ["fg", "bg-fg"],
    ["fg-control", "bg-fg-control"],
    ["fg-muted", "bg-fg-muted"],
    ["on-solid", "bg-on-solid"],
    ["on-toast", "bg-on-toast"],
    ["rating", "bg-rating"],
  ],
  Borders: [
    ["line-card", "bg-line-card"],
    ["line", "bg-line"],
    ["line-control", "bg-line-control"],
  ],
  "Status badges": [
    ["status-want-to-read", "bg-status-want-to-read"],
    ["on-status-want-to-read", "bg-on-status-want-to-read"],
    ["status-reading", "bg-status-reading"],
    ["on-status-reading", "bg-on-status-reading"],
    ["status-done", "bg-status-done"],
    ["on-status-done", "bg-on-status-done"],
  ],
};

const TYPE = [
  ["Page title", "text-3xl font-bold"],
  ["Dialog title", "text-xl font-semibold"],
  ["Card title", "text-lg font-semibold"],
  ["Body and input", "text-base"],
  ["Field label and button", "text-sm font-medium"],
  ["Small text", "text-sm"],
  ["Badge", "text-xs font-semibold"],
];

const SHAPES = [
  ["Controls", "rounded-lg border"],
  ["Cards", "rounded-xl border shadow-sm"],
  ["Toast", "rounded-lg border shadow-lg"],
  ["Dialog", "rounded-xl border shadow-xl"],
  ["Badges and filters", "rounded-full border"],
  ["Focus", "rounded-lg outline-2 outline-offset-2 outline-action"],
];

const meta = {
  title: "Foundations",
  tags: ["!autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Colors: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      {Object.entries(COLORS).map(([role, swatches]) => (
        <section key={role}>
          <h2 className="mb-2 text-lg font-semibold">{role}</h2>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {swatches.map(([use, classes]) => (
              <li key={use} className="text-sm">
                <div
                  className={`mb-1 h-16 rounded-lg border border-line ${classes}`}
                />
                <p className="font-medium">{use}</p>
                <code className="text-xs">{classes}</code>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  ),
};

export const Typography: Story = {
  render: () => (
    <ul className="flex flex-col gap-4">
      {TYPE.map(([use, classes]) => (
        <li key={use}>
          <p className={classes}>{use}</p>
          <code className="text-xs">{classes}</code>
        </li>
      ))}
    </ul>
  ),
};

export const Shape: Story = {
  render: () => (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-3">
      {SHAPES.map(([use, classes]) => (
        <li key={use} className="text-sm">
          <div
            className={`mb-2 h-20 border-line bg-card ${classes}`}
          />
          <p className="font-medium">{use}</p>
          <code className="text-xs">{classes}</code>
        </li>
      ))}
    </ul>
  ),
};
