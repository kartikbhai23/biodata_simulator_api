"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-bg p-6 text-text">
        <div className="max-w-md rounded-lg border border-border bg-surface p-6 text-center shadow-card">
          <h1 className="text-xl font-semibold">Application error</h1>
          <p className="mt-2 text-sm text-muted">{error.message || "An unexpected error occurred."}</p>
          <button
            type="button"
            onClick={reset}
            className="mt-4 rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-surface-2"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
