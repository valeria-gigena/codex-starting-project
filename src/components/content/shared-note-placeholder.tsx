import { PageIntro } from "@/components/content/page-intro";
import { Card } from "@/components/ui/card";
import { PlaceholderLines } from "@/components/ui/placeholder-lines";
import { StatusPill } from "@/components/ui/status-pill";

type SharedNotePlaceholderProps = {
  title: string;
  description: string;
  tokenLabel: string;
};

export function SharedNotePlaceholder({
  title,
  description,
  tokenLabel,
}: Readonly<SharedNotePlaceholderProps>) {
  return (
    <div className="space-y-6">
      <PageIntro
        eyebrow="Shared Note Route"
        title={title}
        description={description}
        statusLabel="Read-only placeholder"
      />

      <Card
        title="Token resolution preview"
        description="The final route will hash and resolve tokens server-side, then render sanitized HTML. This version only shows a structural stand-in."
      >
        <div className="flex flex-wrap gap-3">
          <StatusPill label={`Token: ${tokenLabel}`} tone="accent" />
          <StatusPill label="No note lookup yet" tone="warning" />
        </div>
      </Card>

      <Card
        title="Sanitized content placeholder"
        description="A dummy article shell for future rendered note HTML."
        className="p-8"
      >
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="text-2xl font-semibold text-[var(--foreground)]">Shared note title placeholder</div>
            <div className="text-sm text-[var(--muted)]">Last updated placeholder metadata</div>
          </div>
          <PlaceholderLines widths={["100%", "94%", "88%", "82%", "67%", "76%", "58%"]} />
        </div>
      </Card>
    </div>
  );
}
