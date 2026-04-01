import { Card } from "@/components/ui/card";
import { PlaceholderLines } from "@/components/ui/placeholder-lines";
import { StatusPill } from "@/components/ui/status-pill";

type LoadingStateCardProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function LoadingStateCard({
  eyebrow,
  title,
  description,
}: Readonly<LoadingStateCardProps>) {
  return (
    <Card eyebrow={eyebrow} title={title} description={description}>
      <div className="space-y-4">
        <StatusPill label="Suspense fallback" tone="accent" />
        <div className="rounded-[24px] border border-[var(--border)] bg-white/70 p-5">
          <PlaceholderLines widths={["100%", "88%", "74%", "92%"]} />
        </div>
      </div>
    </Card>
  );
}
