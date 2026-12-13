import type { Metadata } from "next";
import { cookies } from "next/headers";
import { RegisterPageView } from "@/features/auth/components";
import type { RegisterServerContext } from "@/features/auth/types/auth.types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Register a new account with secure validation.",
};

/**
 * Server-Side Rendered (SSR) Register Page.
 * Reads request cookies on the server and passes initial context to the feature view.
 */
export default async function RegisterPage() {
  const cookieStore = await cookies();
  const hasRefreshCookie = Boolean(cookieStore.get("refreshToken")?.value);

  const serverContext: RegisterServerContext = {
    appName: "AuthFlow",
    hasRefreshCookie,
    renderedAt: new Date().toISOString(),
  };

  return <RegisterPageView context={serverContext} />;
}
