import { NotFoundPlaceholder } from "@/components/content/not-found-placeholder";
import { StandaloneShell } from "@/components/layout/standalone-shell";

export default function NotFound() {
  return (
    <StandaloneShell>
      <NotFoundPlaceholder />
    </StandaloneShell>
  );
}
