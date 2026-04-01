type PlaceholderButtonProps = {
  label: string;
  variant?: "primary" | "secondary" | "ghost";
  fullWidth?: boolean;
};

export function PlaceholderButton({
  label,
  variant = "primary",
  fullWidth = false,
}: Readonly<PlaceholderButtonProps>) {
  const variantClasses =
    variant === "primary"
      ? "border-transparent bg-[var(--accent)] text-white"
      : variant === "secondary"
        ? "border-[var(--border)] bg-white/80 text-[var(--foreground)]"
        : "border-[rgba(15,151,164,0.18)] bg-[var(--accent-soft)] text-[var(--accent-strong)]";

  return (
    <button
      type="button"
      disabled
      aria-disabled="true"
      className={`rounded-full border px-5 py-3 text-sm font-semibold shadow-sm opacity-85 ${variantClasses} ${fullWidth ? "w-full" : ""}`.trim()}
    >
      {label}
    </button>
  );
}
