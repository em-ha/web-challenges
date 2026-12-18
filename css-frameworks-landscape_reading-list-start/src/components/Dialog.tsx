import { useEffect, useId, useRef, type ReactNode, type RefObject } from "react";

type DialogProps = {
  title: string;
  onClose: () => void;
  /** Gets the focus if the opening button is gone after closing. */
  fallbackFocusRef?: RefObject<HTMLElement | null>;
  children: ReactNode;
};

/** A modal dialog. It is open as long as it is rendered. */
export default function Dialog({
  title,
  onClose,
  fallbackFocusRef,
  children,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    dialog?.showModal();

    return () => {
      dialog?.close();
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus();
      } else {
        fallbackFocusRef?.current?.focus();
      }
    };
  }, [fallbackFocusRef]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        // Browsers can close a dialog without a cancelable `cancel` event.
        if (!ref.current?.open) onClose();
      }}
      className="m-auto w-full max-w-md rounded-xl bg-card p-6 text-fg shadow-xl backdrop:bg-overlay"
    >
      <h2 id={titleId} className="mb-4 text-xl font-semibold wrap-anywhere">
        {title}
      </h2>
      {children}
    </dialog>
  );
}
