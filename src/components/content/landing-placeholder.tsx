import { EmptyStateCard } from "@/components/content/empty-state-card";
import { PageIntro } from "@/components/content/page-intro";
import { Card } from "@/components/ui/card";
import { PlaceholderButton } from "@/components/ui/placeholder-button";
import { StatusPill } from "@/components/ui/status-pill";

export function LandingPlaceholder() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <Card className="p-8">
        <PageIntro
          eyebrow="Route Scaffold"
          title="TinyNotes base pages are reserved here"
          description="The real home route will eventually redirect based on auth state. For this scaffold pass it stays static and explains the future behavior."
          statusLabel="Static placeholder"
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Card
            title="Future redirect destinations"
            description="Unauthenticated visitors will go to login, while authenticated users will land in the notes workspace."
            className="bg-[var(--surface-muted)]"
          >
            <div className="flex flex-wrap gap-3">
              <StatusPill label="/login" tone="accent" />
              <StatusPill label="/notes" tone="neutral" />
            </div>
          </Card>

          <Card
            title="What is already in place"
            description="Dedicated layouts, placeholder pages, route-level loading states, error boundaries, and a custom 404."
            className="bg-[var(--surface-muted)]"
          >
            <div className="flex flex-wrap gap-3">
              <PlaceholderButton label="Dummy primary action" />
              <PlaceholderButton label="Dummy secondary action" variant="secondary" />
            </div>
          </Card>
        </div>
      </Card>

      <EmptyStateCard
        title="Implementation intentionally deferred"
        description="Authentication, note persistence, share tokens, rich-text editing, and database access remain out of scope for this scaffold."
        actionLabel="Placeholder only"
      />
    </div>
  );
}
