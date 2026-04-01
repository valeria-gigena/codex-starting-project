import { NoteEditorPlaceholder } from "@/components/content/note-editor-placeholder";

type NotePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function NoteDetailPage({ params }: NotePageProps) {
  const { id } = await params;

  return (
    <NoteEditorPlaceholder
      mode="existing"
      title="Open note placeholder"
      description="This page reserves the edit and share-management route without loading or mutating any real note data."
      referenceLabel={`Note id: ${id}`}
    />
  );
}
