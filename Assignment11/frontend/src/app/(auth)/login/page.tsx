import type { Metadata } from "next";
import { cookies } from "next/headers";
import { LoginPageView } from "@/features/auth/components";
import type { LoginServerContext } from "@/features/auth/types/auth.types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your account with secure session authentication.",
};

/**
 * Server-Side Rendered (SSR) Login Page.
 * Reads request cookies on the server and passes initial context to the feature view.
 */
export default async function LoginPage() {
  const cookieStore = await cookies();
  const hasRefreshCookie = Boolean(cookieStore.get("refreshToken")?.value);

  const serverContext: LoginServerContext = {
    appName: "AuthFlow",
    hasRefreshCookie,
    renderedAt: new Date().toISOString(),
  };

  return <LoginPageView context={serverContext} />;
}
