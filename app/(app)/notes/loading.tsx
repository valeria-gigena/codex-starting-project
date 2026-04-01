import { LoadingStateCard } from "@/components/content/loading-state-card";

export default function NotesLoading() {
  return (
    <LoadingStateCard
      eyebrow="Loading Placeholder"
      title="Notes route loading boundary"
      description="Dummy loading content for list, create, and note detail routes."
    />
  );
}
