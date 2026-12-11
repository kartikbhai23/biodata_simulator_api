"use client";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <Alert tone="danger" title="Something went wrong">
        <p className="mt-1 text-sm">{error.message || "An unexpected error occurred while rendering this page."}</p>
        <Button className="mt-4" variant="outline" onClick={reset}>
          Try again
        </Button>
      </Alert>
    </div>
  );
}
