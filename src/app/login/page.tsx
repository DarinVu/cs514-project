import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SignInForm } from "@/components/SignInForm";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Sign in · SDSU Food" };

export default async function LoginPage() {
  if (await getSession()) redirect("/");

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
