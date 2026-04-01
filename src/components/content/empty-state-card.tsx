import { Card } from "@/components/ui/card";
import { PlaceholderButton } from "@/components/ui/placeholder-button";

type EmptyStateCardProps = {
  title: string;
  description: string;
  actionLabel: string;
};

export function EmptyStateCard({
  title,
  description,
  actionLabel,
}: Readonly<EmptyStateCardProps>) {
  return (
    <Card title={title} description={description}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-[var(--muted)]">
          This panel is intentionally static and represents the empty state only.
        </div>
        <PlaceholderButton label={actionLabel} variant="secondary" />
      </div>
    </Card>
  );
}
