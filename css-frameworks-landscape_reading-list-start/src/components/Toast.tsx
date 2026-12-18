type ToastProps = { message: string };

export default function Toast({ message }: ToastProps) {
  return (
    <div role="status" className="fixed inset-x-4 bottom-4 flex justify-center">
      {message && (
        <p className="rounded-lg bg-slate-900 px-4 py-3 text-sm text-white shadow-lg dark:bg-slate-100 dark:text-slate-900">
          {message}
        </p>
      )}
    </div>
  );
}
