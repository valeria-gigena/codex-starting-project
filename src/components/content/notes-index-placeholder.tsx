import { EmptyStateCard } from "@/components/content/empty-state-card";
import { PageIntro } from "@/components/content/page-intro";
import { Card } from "@/components/ui/card";
import { PlaceholderLines } from "@/components/ui/placeholder-lines";
import { StatusPill } from "@/components/ui/status-pill";

const noteRows = [
  "Placeholder note one",
  "Placeholder note two",
  "Placeholder note three",
];

export function NotesIndexPlaceholder() {
  return (
    <div className="space-y-6">
      <Card className="p-8">
        <PageIntro
          eyebrow="Notes Index"
          title="Your notes list placeholder"
          description="This route reserves the authenticated list view. Sorting, fetching, and ownership checks are intentionally not implemented yet."
          statusLabel="Dummy data"
        />
      </Card>

      <Card
        title="Recent notes preview"
        description="A structural mock of the sorted notes list. No real content is loaded from any store."
      >
        <div className="space-y-4">
          {noteRows.map((label, index) => (
            <div
              key={label}
              className="rounded-[24px] border border-[var(--border)] bg-white/70 p-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-2">
                  <div className="text-base font-semibold text-[var(--foreground)]">{label}</div>
                  <PlaceholderLines widths={["100%", "78%", "54%"]} />
                </div>
                <StatusPill label={`Updated slot ${index + 1}`} tone="neutral" />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <EmptyStateCard
        title="Empty state placeholder"
        description="The final app will show this when a user has no notes yet. For now it exists as a reusable dummy component."
        actionLabel="Create first note"
      />
    </div>
  );
}
