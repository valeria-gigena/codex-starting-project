import type { ReactNode } from "react";

export function StandaloneShell({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <main className="relative flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">
      <div className="w-full max-w-6xl rounded-[36px] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow)] backdrop-blur-xl sm:p-6 lg:p-8">
        {children}
      </div>
    </main>
  );
}
