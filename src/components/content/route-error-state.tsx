"use client";

type RouteErrorStateProps = {
  eyebrow: string;
  title: string;
  description: string;
  detail: string;
  onRetry: () => void;
};

export function RouteErrorState({
  eyebrow,
  title,
  description,
  detail,
  onRetry,
}: Readonly<RouteErrorStateProps>) {
  return (
    <section className="rounded-[28px] border border-[rgba(200,139,67,0.2)] bg-[rgba(255,248,240,0.86)] p-6 shadow-[var(--shadow)]">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--warning)]">
          {eyebrow}
        </p>
        <h1
          className="text-3xl font-semibold tracking-tight text-[var(--foreground)]"
          style={{ fontFamily: "var(--font-display-stack)" }}
        >
          {title}
        </h1>
        <p className="max-w-2xl text-sm leading-7 text-[var(--muted)]">{description}</p>
      </div>

      <div className="mt-6 rounded-[24px] border border-[rgba(200,139,67,0.16)] bg-white/70 p-4 text-sm text-[var(--muted)]">
        {detail}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onRetry}
          className="rounded-full border border-transparent bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white shadow-sm"
        >
          Reset boundary
        </button>
        <div className="rounded-full border border-[var(--border)] bg-white/70 px-4 py-3 text-sm text-[var(--muted)]">
          Generic placeholder messaging only
        </div>
      </div>
    </section>
  );
}
