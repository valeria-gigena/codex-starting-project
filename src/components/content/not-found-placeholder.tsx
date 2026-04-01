import { EmptyStateCard } from "@/components/content/empty-state-card";
import { PageIntro } from "@/components/content/page-intro";
import { Card } from "@/components/ui/card";
import { StatusPill } from "@/components/ui/status-pill";

export function NotFoundPlaceholder() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <Card className="p-8">
        <PageIntro
          eyebrow="Custom 404"
          title="This TinyNotes route does not exist"
          description="The scaffold includes a branded not-found experience for unknown pages and future missing resources."
          statusLabel="Not found placeholder"
        />

        <div className="mt-8 flex flex-wrap gap-3">
          <StatusPill label="Unknown route" tone="warning" />
          <StatusPill label="Future missing resource state" tone="neutral" />
        </div>
      </Card>

      <EmptyStateCard
        title="Reserved for missing pages and resources"
        description="Later, invalid share tokens or unavailable resources can route to the same polished not-found experience."
        actionLabel="Return placeholder"
      />
    </div>
  );
}
