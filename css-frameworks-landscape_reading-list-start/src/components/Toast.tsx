type ToastProps = { message: string };

export default function Toast({ message }: ToastProps) {
  return (
    <div role="status" className="fixed inset-x-4 bottom-4 flex justify-center">
      {message && (
        <p className="rounded-lg bg-toast px-4 py-3 text-sm text-on-toast shadow-lg">
          {message}
        </p>
      )}
    </div>
  );
}
