export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[70vh] items-center justify-center bg-black px-6 text-white"
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="h-5 w-5 animate-spin rounded-full border-2 border-white/20 border-t-white motion-reduce:animate-none"
        />
        <span className="text-sm">Loading page…</span>
      </div>
    </div>
  );
}
