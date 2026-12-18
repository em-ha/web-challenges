import { useState, type ReactNode } from "react";

import Button from "@/components/Button";

type DialogDemoProps = { children: (close: () => void) => ReactNode };

export default function DialogDemo({ children }: DialogDemoProps) {
  const [open, setOpen] = useState(true);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open dialog</Button>
      {open && children(() => setOpen(false))}
    </>
  );
}
