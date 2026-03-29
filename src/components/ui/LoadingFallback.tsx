export function LoadingFallback() {
  return (
    <div
      className="flex min-h-[40vh] items-center justify-center text-sm text-warm-muted"
      role="status"
      aria-live="polite"
    >
      در حال بارگذاری…
    </div>
  );
}
