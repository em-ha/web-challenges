import type { Meta, StoryObj } from "@storybook/react-vite";

// A hand-written record of the classes the components use.
// Update it when you change a colour, text style or shape.

const COLORS = {
  Action: [
    ["Primary button", "bg-indigo-600 dark:bg-indigo-500"],
    ["Selected filter", "bg-indigo-600 dark:bg-indigo-400"],
    ["Focus outline", "bg-indigo-600 dark:bg-indigo-400"],
  ],
  Danger: [
    ["Delete button", "bg-red-700 dark:bg-red-400"],
    ["Error text", "bg-red-700 dark:bg-red-400"],
  ],
  Surfaces: [
    ["Page", "bg-slate-50 dark:bg-slate-950"],
    ["Card and dialog", "bg-white dark:bg-slate-900"],
    ["Input and secondary button", "bg-white dark:bg-slate-800"],
    ["Toast", "bg-slate-900 dark:bg-slate-100"],
  ],
  Text: [
    ["Default", "bg-slate-900 dark:bg-slate-100"],
    ["Muted", "bg-slate-600 dark:bg-slate-400"],
    ["Rating stars", "bg-amber-700 dark:bg-amber-400"],
  ],
  Borders: [
    ["Card", "bg-slate-200 dark:bg-slate-700"],
    ["Secondary button and filter", "bg-slate-300 dark:bg-slate-600"],
    ["Input", "bg-slate-500 dark:bg-slate-400"],
  ],
  "Status badges": [
    ["Want to read", "bg-blue-100 dark:bg-blue-900"],
    ["Reading", "bg-amber-100 dark:bg-amber-900"],
    ["Done", "bg-green-100 dark:bg-green-900"],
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
  ["Focus", "rounded-lg outline-2 outline-offset-2 outline-indigo-600 dark:outline-indigo-400"],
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
                  className={`mb-1 h-16 rounded-lg border border-slate-300 dark:border-slate-600 ${classes}`}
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
            className={`mb-2 h-20 border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900 ${classes}`}
          />
          <p className="font-medium">{use}</p>
          <code className="text-xs">{classes}</code>
        </li>
      ))}
    </ul>
  ),
};
