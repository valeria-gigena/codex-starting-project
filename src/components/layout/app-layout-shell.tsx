import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { StatusPill } from "@/components/ui/status-pill";

const navItems = [
  { label: "All notes", description: "Dummy listing route", href: "/notes" },
  { label: "New note", description: "Editor creation placeholder", href: "/notes/new" },
  { label: "Shared note", description: "Public token route preview", href: "/s/demo-token" },
];

export function AppLayoutShell({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:items-start">
      <aside className="w-full lg:sticky lg:top-6 lg:max-w-sm">
        <Card
          eyebrow="Authenticated Shell"
          title="Notes workspace scaffold"
          description="This shared layout reserves the future app shell for note management routes."
          className="p-6"
        >
          <div className="space-y-4">
            <StatusPill label="No auth guard yet" tone="warning" />
            <nav className="space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block rounded-[22px] border border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3 transition hover:border-[var(--accent-soft-strong)] hover:bg-white/90"
                >
                  <div className="text-sm font-semibold text-[var(--foreground)]">{item.label}</div>
                  <div className="mt-1 text-sm text-[var(--muted)]">{item.description}</div>
                </a>
              ))}
            </nav>
          </div>
        </Card>
      </aside>

      <div className="flex-1 space-y-6">
        <Card
          eyebrow="App Frame"
          title="TinyNotes placeholder dashboard"
          description="A reusable header frame shared by all authenticated note routes."
          className="p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-[var(--muted)]">
              Future navigation, session controls, and note metadata can be mounted here.
            </div>
            <StatusPill label="Dummy content only" tone="accent" />
          </div>
        </Card>

        {children}
      </div>
    </main>
  );
}
