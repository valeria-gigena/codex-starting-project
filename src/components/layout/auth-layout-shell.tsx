import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { StatusPill } from "@/components/ui/status-pill";

export function AuthLayoutShell({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl items-center px-4 py-8 sm:px-6">
      <div className="grid w-full gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card
          eyebrow="TinyNotes"
          title="Base auth shell"
          description="A reusable placeholder shell for login and registration routes. Real credential flows will plug into this layout later."
          className="min-h-[420px] p-8"
        >
          <div className="space-y-6">
            <StatusPill label="Elegant acqua theme" tone="accent" />
            <div className="space-y-3 text-sm text-[var(--muted)]">
              <p>Shared auth messaging lives in the layout so both pages inherit the same structure.</p>
              <p>This surface intentionally avoids wiring forms, validation, or provider logic.</p>
            </div>
          </div>
        </Card>

        <div className="rounded-[32px] border border-[var(--border)] bg-[var(--surface-strong)] p-4 shadow-[var(--shadow)] backdrop-blur-xl sm:p-6">
          {children}
        </div>
      </div>
    </main>
  );
}
