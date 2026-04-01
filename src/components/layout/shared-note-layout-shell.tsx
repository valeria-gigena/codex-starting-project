import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { StatusPill } from "@/components/ui/status-pill";

export function SharedNoteLayoutShell({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-4 py-10 sm:px-6">
      <Card
        eyebrow="Public Share Shell"
        title="Read-only shared note scaffold"
        description="This layout reserves the public-facing route for note sharing without exposing real token logic or rendered note content yet."
        className="mb-6 p-6"
      >
        <StatusPill label="Public route placeholder" tone="accent" />
      </Card>

      <div className="rounded-[32px] border border-[var(--border)] bg-[var(--surface-strong)] p-4 shadow-[var(--shadow)] backdrop-blur-xl sm:p-6">
        {children}
      </div>
    </main>
  );
}
