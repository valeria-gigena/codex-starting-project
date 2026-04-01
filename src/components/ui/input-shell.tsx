import { PlaceholderLines } from "@/components/ui/placeholder-lines";

type InputShellProps = {
  label: string;
  hint?: string;
};

export function InputShell({ label, hint }: Readonly<InputShellProps>) {
  return (
    <div className="space-y-3 rounded-[24px] border border-[var(--border)] bg-white/70 p-4">
      <div className="text-sm font-medium text-[var(--foreground)]">{label}</div>
      <PlaceholderLines widths={["100%", "72%"]} />
      {hint ? <div className="text-xs text-[var(--muted)]">{hint}</div> : null}
    </div>
  );
}
