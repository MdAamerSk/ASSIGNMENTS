import React from "react";
import { KeyRound, RefreshCw, ShieldCheck, Sparkles } from "lucide-react";
import type { LoginServerContext } from "../types/auth.types";
import { AuthSidebar, type AuthSidebarHighlight } from "./AuthSidebar";

export interface LoginSidebarProps {
  context: LoginServerContext;
}

const HIGHLIGHTS: AuthSidebarHighlight[] = [
  {
    icon: KeyRound,
    title: "JWT access & refresh sessions",
    description:
      "Signing in issues a short-lived access token alongside an HTTP-only refresh cookie.",
  },
  {
    icon: RefreshCw,
    title: "Automatic token rotation",
    description:
      "Refresh tokens rotate per session and detect reuse to keep your workspace protected.",
  },
  {
    icon: ShieldCheck,
    title: "Verified credential checks",
    description:
      "Server-side validation and bcrypt hash comparison ensure only authorized access.",
  },
];

/**
 * Server-renderable brand and security showcase panel for the login layout.
 */
export function LoginSidebar({ context }: LoginSidebarProps) {
  return (
    <AuthSidebar
      context={context}
      badgeIcon={<Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
      badgeText="Welcome back to your workspace"
      heading="Sign in to continue where you left off."
      description="Access your protected API endpoints, manage products, and keep your active session synced securely."
      highlights={HIGHLIGHTS}
    />
  );
}
