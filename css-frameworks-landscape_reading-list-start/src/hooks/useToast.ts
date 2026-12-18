import { useEffect, useState } from "react";

const DURATION_MS = 3000;

type ToastState = { id: number; message: string };

export function useToast() {
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timeout = setTimeout(() => setToast(null), DURATION_MS);
    return () => clearTimeout(timeout);
  }, [toast]);

  function showToast(message: string) {
    setToast((current) => ({ id: (current?.id ?? 0) + 1, message }));
  }

  return { message: toast?.message ?? "", showToast };
}
