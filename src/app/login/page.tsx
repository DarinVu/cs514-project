import type { Metadata } from "next";
import { SignInForm } from "@/components/SignInForm";

export const metadata: Metadata = { title: "Sign in · SDSU Food" };

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-sm py-8">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
        <p className="mt-1 text-sm text-muted">
          Sign in with your SDSU account to review, report, and follow friends.
        </p>
      </div>
      <SignInForm />
    </div>
  );
}
