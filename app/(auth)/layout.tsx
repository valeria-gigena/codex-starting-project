import type { ReactNode } from "react";
import { AuthLayoutShell } from "@/components/layout/auth-layout-shell";

export default function AuthLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <AuthLayoutShell>{children}</AuthLayoutShell>;
}
