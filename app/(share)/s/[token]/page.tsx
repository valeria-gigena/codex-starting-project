import { SharedNotePlaceholder } from "@/components/content/shared-note-placeholder";

type SharedNotePageProps = {
  params: Promise<{
    token: string;
  }>;
};

export default async function SharedNotePage({ params }: SharedNotePageProps) {
  const { token } = await params;

  return (
    <SharedNotePlaceholder
      title="Public shared note placeholder"
      description="This route reserves the public share surface. Sanitized HTML rendering and token resolution will be added later."
      tokenLabel={token}
    />
  );
}
