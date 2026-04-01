import { LoadingStateCard } from "@/components/content/loading-state-card";

export default function SharedNoteLoading() {
  return (
    <LoadingStateCard
      eyebrow="Loading Placeholder"
      title="Shared note loading boundary"
      description="Dummy loading content for public token resolution."
    />
  );
}
