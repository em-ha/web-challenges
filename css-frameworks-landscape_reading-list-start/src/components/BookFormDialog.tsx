import { useState, type FormEvent } from "react";

import { STATUS_LABELS } from "@/books";
import Button from "@/components/Button";
import Dialog from "@/components/Dialog";
import Field, { CONTROL_CLASSES } from "@/components/Field";
import type { Book, NewBook, Status } from "@/types";

const EMPTY_BOOK: NewBook = {
  title: "",
  author: "",
  status: "want-to-read",
  rating: null,
  notes: "",
};

type BookFormDialogProps = {
  /** The book to edit. Without it, a new book is added. */
  book?: Book;
  onSave: (values: NewBook) => void;
  onClose: () => void;
};

export default function BookFormDialog({
  book,
  onSave,
  onClose,
}: BookFormDialogProps) {
  const [values, setValues] = useState<NewBook>(book ?? EMPTY_BOOK);
  const [error, setError] = useState("");

  function change(changes: Partial<NewBook>) {
    setValues((current) => ({ ...current, ...changes }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const title = values.title.trim();
    const author = values.author.trim();
    if (!title || !author) {
      setError("Please enter a title and an author.");
      return;
    }
    onSave({ ...values, title, author });
  }

  return (
    <Dialog title={book ? "Edit book" : "Add book"} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Field label="Title">
          <input
            required
            value={values.title}
            onChange={(event) => change({ title: event.target.value })}
            className={CONTROL_CLASSES}
          />
        </Field>
        <Field label="Author">
          <input
            required
            value={values.author}
            onChange={(event) => change({ author: event.target.value })}
            className={CONTROL_CLASSES}
          />
        </Field>
        <Field label="Status">
          <select
            value={values.status}
            onChange={(event) =>
              change({ status: event.target.value as Status })
            }
            className={CONTROL_CLASSES}
          >
            {Object.entries(STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Rating">
          <select
            value={values.rating ?? ""}
            onChange={(event) =>
              change({ rating: Number(event.target.value) || null })
            }
            className={CONTROL_CLASSES}
          >
            <option value="">Not rated</option>
            {[1, 2, 3, 4, 5].map((stars) => (
              <option key={stars} value={stars}>
                {stars} of 5
              </option>
            ))}
          </select>
        </Field>
        <Field label="Notes">
          <textarea
            rows={3}
            value={values.notes}
            onChange={(event) => change({ notes: event.target.value })}
            className={CONTROL_CLASSES}
          />
        </Field>
        {error && (
          <p role="alert" className="text-sm text-red-700 dark:text-red-400">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="primary">
            Save
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
