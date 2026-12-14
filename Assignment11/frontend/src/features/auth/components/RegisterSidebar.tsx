import React from "react";
import { LockKeyhole, ShieldCheck, Sparkles, Zap } from "lucide-react";
import type { RegisterServerContext } from "../types/auth.types";
import { AuthSidebar, type AuthSidebarHighlight } from "./AuthSidebar";

export interface RegisterSidebarProps {
  context: RegisterServerContext;
}

const HIGHLIGHTS: AuthSidebarHighlight[] = [
  {
    icon: ShieldCheck,
    title: "Strong security by default",
    description:
      "Passwords are validated strictly and stored with bcrypt hashing plus HTTP-only refresh cookies.",
  },
  {
    icon: Zap,
    title: "Fast server-rendered UI",
    description:
      "Initial markup renders directly on the server for instant paint and predictable hydration.",
  },
  {
    icon: LockKeyhole,
    title: "Clean feature architecture",
    description:
      "Modular schemas, hooks, services, and shared UI primitives built for scale.",
  },
];

/**
 * Server-renderable brand and security showcase panel for the registration layout.
 */
export function RegisterSidebar({ context }: RegisterSidebarProps) {
  return (
    <AuthSidebar
      context={context}
      badgeIcon={<Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
      badgeText="Create your workspace identity"
      heading="Start building with a secure account."
      description="Register once to manage products, protect your API sessions, and access your dashboard across devices."
      highlights={HIGHLIGHTS}
    />
  );
}
