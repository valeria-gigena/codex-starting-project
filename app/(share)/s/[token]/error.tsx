"use client";

import { RouteErrorState } from "@/components/content/route-error-state";

type SharedNoteErrorProps = {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
};

export default function SharedNoteError({ error: _error, reset }: SharedNoteErrorProps) {
  return (
    <RouteErrorState
      eyebrow="Public Share Boundary"
      title="Shared note placeholder error state"
      description="This generic boundary keeps the public share route free of sensitive implementation details."
      detail="A generic placeholder error was shown for the public share route. Future token resolution failures will remain user-safe."
      onRetry={reset}
    />
  );
}
