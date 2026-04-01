import { AuthFormPlaceholder } from "@/components/content/auth-form-placeholder";

export default function RegisterPage() {
  return (
    <AuthFormPlaceholder
      mode="register"
      eyebrow="Credentials Placeholder"
      title="Create your TinyNotes account"
      description="This scaffold reserves the registration route and layout without implementing any actual account logic yet."
    />
  );
}
