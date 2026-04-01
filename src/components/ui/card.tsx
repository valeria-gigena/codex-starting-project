import type { ReactNode } from "react";

type CardProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  children?: ReactNode;
  footer?: ReactNode;
  className?: string;
};

export function Card({
  eyebrow,
  title,
  description,
  children,
  footer,
  className = "",
}: Readonly<CardProps>) {
  return (
    <section
      className={`rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow)] backdrop-blur-sm ${className}`.trim()}
    >
      {(eyebrow || title || description) && (
        <div className="space-y-3">
          {eyebrow ? (
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent-strong)]">
              {eyebrow}
            </p>
          ) : null}
          {title ? (
            <h2
              className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-[2rem]"
              style={{ fontFamily: "var(--font-display-stack)" }}
            >
              {title}
            </h2>
          ) : null}
          {description ? <p className="max-w-2xl text-sm leading-7 text-[var(--muted)]">{description}</p> : null}
        </div>
      )}

      {children ? <div className={eyebrow || title || description ? "mt-6" : ""}>{children}</div> : null}
      {footer ? <div className="mt-6">{footer}</div> : null}
    </section>
  );
}
