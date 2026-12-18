import Button from "@/components/Button";
import Rating from "@/components/Rating";
import StatusBadge from "@/components/StatusBadge";
import type { Book } from "@/types";

type BookCardProps = {
  book: Book;
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
};

export default function BookCard({ book, onEdit, onDelete }: BookCardProps) {
  return (
    <li className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 wrap-anywhere shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div>
        <h2 className="text-lg font-semibold">{book.title}</h2>
        <p className="text-slate-600 dark:text-slate-400">{book.author}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <StatusBadge status={book.status} />
        <Rating rating={book.rating} />
      </div>
      {book.notes && <p className="text-sm">{book.notes}</p>}
      <div className="mt-auto flex gap-2 pt-2">
        <Button aria-label={`Edit ${book.title}`} onClick={() => onEdit(book)}>
          Edit
        </Button>
        <Button
          aria-label={`Delete ${book.title}`}
          onClick={() => onDelete(book)}
        >
          Delete
        </Button>
      </div>
    </li>
  );
}
