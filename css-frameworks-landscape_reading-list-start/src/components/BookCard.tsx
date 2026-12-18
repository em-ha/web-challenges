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
    <li className="flex flex-col gap-3 rounded-xl border border-line-card bg-card p-4 wrap-anywhere shadow-sm">
      <div>
        <h2 className="text-lg font-semibold">{book.title}</h2>
        <p className="text-fg-muted">{book.author}</p>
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
