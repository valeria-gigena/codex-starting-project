"use client";

import { RouteErrorState } from "@/components/content/route-error-state";

type NotesErrorProps = {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
};

export default function NotesError({ error: _error, reset }: NotesErrorProps) {
  return (
    <RouteErrorState
      eyebrow="Notes Boundary"
      title="Notes placeholder error state"
      description="This dummy boundary shows where generic notes-area errors will surface once real data and actions exist."
      detail="A generic placeholder error was shown for the notes area. Real logging and user-safe handling will be added later."
      onRetry={reset}
    />
  );
}
