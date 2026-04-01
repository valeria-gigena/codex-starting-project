import { StatusPill } from "@/components/ui/status-pill";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  statusLabel?: string;
};

export function PageIntro({
  eyebrow,
  title,
  description,
  statusLabel,
}: Readonly<PageIntroProps>) {
  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent-strong)]">
        {eyebrow}
      </p>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-3xl space-y-3">
          <h1
            className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl"
            style={{ fontFamily: "var(--font-display-stack)" }}
          >
            {title}
          </h1>
          <p className="text-base leading-8 text-[var(--muted)]">{description}</p>
        </div>

        {statusLabel ? <StatusPill label={statusLabel} tone="accent" /> : null}
      </div>
    </div>
  );
}
