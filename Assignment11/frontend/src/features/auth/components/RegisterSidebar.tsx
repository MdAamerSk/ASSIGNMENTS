import React from "react";
import { Layers, LockKeyhole, ShieldCheck, Sparkles, Zap } from "lucide-react";
import type { RegisterServerContext } from "../types/auth.types";

export interface RegisterSidebarProps {
  context: RegisterServerContext;
}

const HIGHLIGHTS = [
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
    <aside className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-slate-950 p-8 text-white shadow-2xl shadow-slate-900/20 lg:p-10">
      {/* Subtle decorative radial highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-indigo-500/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl"
      />

      <div className="relative space-y-8">
        <div className="inline-flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 ring-1 ring-indigo-400/30">
            <Layers className="h-5 w-5 text-indigo-300" aria-hidden="true" />
          </span>
          <div>
            <p className="text-base font-semibold tracking-tight text-white">
              {context.appName}
            </p>
            <p className="text-xs text-slate-400">Account Portal</p>
          </div>
        </div>

        <div className="space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-200">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Create your workspace identity
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Start building with a secure account.
          </h1>
          <p className="max-w-md text-sm leading-6 text-slate-300">
            Register once to manage products, protect your API sessions, and
            access your dashboard across devices.
          </p>
        </div>

        <ul className="space-y-4 pt-2">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.title}
                className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <h2 className="text-sm font-semibold text-white">
                    {item.title}
                  </h2>
                  <p className="text-xs leading-5 text-slate-300">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="relative mt-10 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-slate-400">
        <span>SSR Ready • Feature-Based React</span>
        <span className="font-mono text-[11px] text-slate-500">
          {context.renderedAt.slice(0, 10)}
        </span>
      </div>
    </aside>
  );
}
