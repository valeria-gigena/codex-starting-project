import { PageIntro } from "@/components/content/page-intro";
import { Card } from "@/components/ui/card";
import { InputShell } from "@/components/ui/input-shell";
import { PlaceholderButton } from "@/components/ui/placeholder-button";

type AuthFormPlaceholderProps = {
  mode: "login" | "register";
  eyebrow: string;
  title: string;
  description: string;
};

export function AuthFormPlaceholder({
  mode,
  eyebrow,
  title,
  description,
}: Readonly<AuthFormPlaceholderProps>) {
  return (
    <div className="space-y-6">
      <PageIntro
        eyebrow={eyebrow}
        title={title}
        description={description}
        statusLabel={mode === "login" ? "Login route" : "Register route"}
      />

      <Card
        title={mode === "login" ? "Credentials form placeholder" : "Registration form placeholder"}
        description="These inputs are visual placeholders only and are not connected to any backend or validation flow."
      >
        <div className="space-y-4">
          {mode === "register" ? <InputShell label="Name" hint="Future account display name" /> : null}
          <InputShell label="Email" hint="Future credentials email field" />
          <InputShell label="Password" hint="Future secure password field" />
        </div>
      </Card>

      <div className="flex flex-col gap-3 sm:flex-row">
        <PlaceholderButton
          label={mode === "login" ? "Dummy log in button" : "Dummy create account button"}
        />
        <PlaceholderButton label="Secondary placeholder action" variant="ghost" />
      </div>
    </div>
  );
}
