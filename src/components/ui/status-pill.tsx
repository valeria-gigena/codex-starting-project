type StatusPillProps = {
  label: string;
  tone?: "accent" | "neutral" | "warning";
};

export function StatusPill({
  label,
  tone = "neutral",
}: Readonly<StatusPillProps>) {
  const toneClasses =
    tone === "accent"
      ? "border-[rgba(15,151,164,0.22)] bg-[var(--accent-soft)] text-[var(--accent-strong)]"
      : tone === "warning"
        ? "border-[rgba(200,139,67,0.22)] bg-[rgba(248,236,220,0.82)] text-[var(--warning)]"
        : "border-[var(--border)] bg-white/70 text-[var(--muted)]";

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${toneClasses}`}
    >
      {label}
    </span>
  );
}
