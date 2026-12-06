import { Suspense } from "react";
import { LoginBrandingPanel } from "@/components/auth/LoginBrandingPanel";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className="grid min-h-dvh md:grid-cols-2">
      <Suspense fallback={<div className="min-h-dvh bg-white" />}>
        <LoginForm />
      </Suspense>
      <LoginBrandingPanel />
    </div>
  );
}
