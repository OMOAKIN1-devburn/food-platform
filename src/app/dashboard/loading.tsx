export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-8" aria-label="Loading">
      <div className="animate-pulse space-y-4">
        <div className="h-8 w-1/2 bg-line" />
        <div className="h-40 bg-line" />
        <div className="h-40 bg-line" />
      </div>
    </main>
  );
}