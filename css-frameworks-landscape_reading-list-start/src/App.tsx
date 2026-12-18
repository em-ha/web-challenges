import { useRef, useState } from "react";

import { filterBooks } from "@/books";
import BookFormDialog from "@/components/BookFormDialog";
import BookList from "@/components/BookList";
import DeleteDialog from "@/components/DeleteDialog";
import Header from "@/components/Header";
import Toast from "@/components/Toast";
import Toolbar from "@/components/Toolbar";
import { useTheme } from "@/hooks/useTheme";
import { useToast } from "@/hooks/useToast";
import type { Book, NewBook, StatusFilter } from "@/types";
import { useBooks } from "@/useBooks";

type OpenDialog =
  | { type: "add" }
  | { type: "edit"; book: Book }
  | { type: "delete"; book: Book }
  | null;

export default function App() {
  const { books, addBook, updateBook, deleteBook } = useBooks();
  const { theme, toggleTheme } = useTheme();
  const { message, showToast } = useToast();
  const [status, setStatus] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const [dialog, setDialog] = useState<OpenDialog>(null);
  const addButtonRef = useRef<HTMLButtonElement>(null);

  function closeDialog() {
    setDialog(null);
  }

  function handleAdd(values: NewBook) {
    addBook(values);
    closeDialog();
    showToast("Book added");
  }

  function handleUpdate(id: string, values: NewBook) {
    updateBook(id, values);
    closeDialog();
    showToast("Book updated");
  }

  function handleDelete(id: string) {
    deleteBook(id);
    closeDialog();
    showToast("Book deleted");
  }

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 p-4 md:p-8">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onAdd={() => setDialog({ type: "add" })}
        addButtonRef={addButtonRef}
      />
      <main className="flex flex-col gap-6">
        <Toolbar
          query={query}
          status={status}
          onQueryChange={setQuery}
          onStatusChange={setStatus}
        />
        <BookList
          books={filterBooks(books, { status, query })}
          onEdit={(book) => setDialog({ type: "edit", book })}
          onDelete={(book) => setDialog({ type: "delete", book })}
        />
      </main>
      {dialog?.type === "add" && (
        <BookFormDialog onSave={handleAdd} onClose={closeDialog} />
      )}
      {dialog?.type === "edit" && (
        <BookFormDialog
          book={dialog.book}
          onSave={(values) => handleUpdate(dialog.book.id, values)}
          onClose={closeDialog}
        />
      )}
      {dialog?.type === "delete" && (
        <DeleteDialog
          book={dialog.book}
          onConfirm={() => handleDelete(dialog.book.id)}
          onClose={closeDialog}
          fallbackFocusRef={addButtonRef}
        />
      )}
      <Toast message={message} />
    </div>
  );
}
