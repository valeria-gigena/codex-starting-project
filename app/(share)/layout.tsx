import type { ReactNode } from "react";
import { SharedNoteLayoutShell } from "@/components/layout/shared-note-layout-shell";

export default function SharedLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <SharedNoteLayoutShell>{children}</SharedNoteLayoutShell>;
}
