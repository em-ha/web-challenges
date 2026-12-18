import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import App from "./App";

function setup() {
  render(<App />);
  return userEvent.setup();
}

test("adds a book, shows a toast and returns the focus", async () => {
  const user = setup();
  const addButton = screen.getByRole("button", { name: "+ Add book" });

  await user.click(addButton);
  await user.type(screen.getByLabelText("Title"), "Emma");
  await user.type(screen.getByLabelText("Author"), "Jane Austen");
  await user.click(screen.getByRole("button", { name: "Save" }));

  expect(screen.getByRole("heading", { name: "Emma" })).toBeInTheDocument();
  expect(screen.getByRole("status")).toHaveTextContent("Book added");
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(addButton).toHaveFocus();
});

test("does not save without title and author", async () => {
  const user = setup();

  await user.click(screen.getByRole("button", { name: "+ Add book" }));
  await user.type(screen.getByLabelText("Title"), "   ");
  await user.click(screen.getByRole("button", { name: "Save" }));

  expect(screen.getByRole("alert")).toHaveTextContent("title and an author");
  expect(screen.getAllByRole("listitem")).toHaveLength(10);
});

test("edits a book", async () => {
  const user = setup();

  await user.click(screen.getByRole("button", { name: "Edit Dune" }));
  const title = screen.getByLabelText("Title");
  await user.clear(title);
  await user.type(title, "Dune Messiah");
  await user.click(screen.getByRole("button", { name: "Save" }));

  expect(
    screen.getByRole("heading", { name: "Dune Messiah" })
  ).toBeInTheDocument();
  expect(screen.getByRole("status")).toHaveTextContent("Book updated");
});

test("deletes a book only after confirmation", async () => {
  const user = setup();
  const deleteButton = screen.getByRole("button", { name: "Delete Dune" });

  await user.click(deleteButton);
  await user.click(screen.getByRole("button", { name: "Cancel" }));
  expect(deleteButton).toHaveFocus();

  await user.click(deleteButton);
  await user.click(
    within(screen.getByRole("dialog")).getByRole("button", { name: "Delete" })
  );

  expect(screen.getAllByRole("listitem")).toHaveLength(9);
  expect(screen.getByRole("status")).toHaveTextContent("Book deleted");
  expect(screen.getByRole("button", { name: "+ Add book" })).toHaveFocus();
});

test("combines filter and search and shows the empty state", async () => {
  const user = setup();

  await user.click(screen.getByRole("radio", { name: "Done" }));
  await user.type(screen.getByRole("searchbox"), "dune");
  expect(screen.getAllByRole("listitem")).toHaveLength(1);

  await user.click(screen.getByRole("radio", { name: "Reading" }));
  expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
  expect(screen.getByText(/No books here yet/)).toBeInTheDocument();
});

test("toggles dark mode and remembers it", async () => {
  const user = setup();

  await user.click(screen.getByRole("button", { name: "Dark mode" }));

  expect(document.documentElement).toHaveClass("dark");
  expect(localStorage.getItem("reading-list:theme")).toBe("dark");
});
