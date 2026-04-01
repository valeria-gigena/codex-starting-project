import { AuthFormPlaceholder } from "@/components/content/auth-form-placeholder";

export default function LoginPage() {
  return (
    <AuthFormPlaceholder
      mode="login"
      eyebrow="Credentials Placeholder"
      title="Log in to TinyNotes"
      description="This page is scaffolded only. Real authentication, validation, and session handling will be added later."
    />
  );
}
