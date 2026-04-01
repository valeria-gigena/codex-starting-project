import { PageIntro } from "@/components/content/page-intro";
import { Card } from "@/components/ui/card";
import { InputShell } from "@/components/ui/input-shell";
import { PlaceholderButton } from "@/components/ui/placeholder-button";
import { PlaceholderLines } from "@/components/ui/placeholder-lines";
import { StatusPill } from "@/components/ui/status-pill";

type NoteEditorPlaceholderProps = {
  mode: "new" | "existing";
  title: string;
  description: string;
  referenceLabel?: string;
};

export function NoteEditorPlaceholder({
  mode,
  title,
  description,
  referenceLabel,
}: Readonly<NoteEditorPlaceholderProps>) {
  return (
    <div className="space-y-6">
      <Card className="p-8">
        <PageIntro
          eyebrow={mode === "new" ? "New Note Route" : "Note Detail Route"}
          title={title}
          description={description}
          statusLabel={mode === "new" ? "Create placeholder" : "Edit placeholder"}
        />
      </Card>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card
          title="Editor surface placeholder"
          description="This area reserves the future title field, TipTap editor, autosave status, and note mutation controls."
        >
          <div className="space-y-4">
            <InputShell label="Title" hint="Future note title input" />

            <div className="flex flex-wrap gap-2">
              <StatusPill label="Bold" tone="neutral" />
              <StatusPill label="Lists" tone="neutral" />
              <StatusPill label="Links" tone="neutral" />
              <StatusPill label="Code" tone="neutral" />
            </div>

            <div className="rounded-[24px] border border-[var(--border)] bg-white/70 p-5">
              <PlaceholderLines widths={["100%", "92%", "88%", "74%", "82%", "68%"]} />
            </div>

            <div className="flex flex-wrap gap-3">
              <PlaceholderButton label="Dummy save state" />
              <PlaceholderButton label="Dummy delete action" variant="secondary" />
            </div>
          </div>
        </Card>

        <Card
          title="Share controls placeholder"
          description="The final route will manage public share enable and disable actions here. This scaffold leaves the whole panel non-functional."
        >
          <div className="space-y-4">
            {referenceLabel ? <StatusPill label={referenceLabel} tone="accent" /> : null}
            <div className="rounded-[24px] border border-[var(--border)] bg-[var(--surface-muted)] p-4">
              <div className="text-sm font-semibold text-[var(--foreground)]">Share URL area</div>
              <div className="mt-2 text-sm text-[var(--muted)]">
                Placeholder only. No token generation, revocation, or clipboard logic exists yet.
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <PlaceholderButton label="Dummy enable share" variant="ghost" />
              <PlaceholderButton label="Dummy disable share" variant="secondary" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
