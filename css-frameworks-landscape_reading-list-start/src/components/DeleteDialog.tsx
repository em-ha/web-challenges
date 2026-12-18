import type { RefObject } from "react";

import Button from "@/components/Button";
import Dialog from "@/components/Dialog";
import type { Book } from "@/types";

type DeleteDialogProps = {
  book: Book;
  onConfirm: () => void;
  onClose: () => void;
  fallbackFocusRef: RefObject<HTMLElement | null>;
};

export default function DeleteDialog({
  book,
  onConfirm,
  onClose,
  fallbackFocusRef,
}: DeleteDialogProps) {
  return (
    <Dialog
      title={`Delete “${book.title}”?`}
      onClose={onClose}
      fallbackFocusRef={fallbackFocusRef}
    >
      <p className="mb-4">This cannot be undone.</p>
      <div className="flex justify-end gap-2">
        <Button onClick={onClose}>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm}>
          Delete
        </Button>
      </div>
    </Dialog>
  );
}
