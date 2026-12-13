import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, LogIn } from "lucide-react";
import { Card } from "@/shared/components/ui";

export const metadata: Metadata = {
  title: "Sign In",
};

export default function LoginPlaceholderPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <Card className="w-full max-w-md p-8 text-center space-y-5">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
          <LogIn className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-1.5">
          <h1 className="text-xl font-bold text-slate-900">Sign In</h1>
          <p className="text-sm text-slate-500">
            The sign-in page has not been implemented yet.
          </p>
        </div>
        <Link
          href="/register"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Register</span>
        </Link>
      </Card>
    </main>
  );
}
