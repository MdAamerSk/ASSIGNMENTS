import React from "react";
import type { RegisterServerContext } from "../types/auth.types";
import { RegisterForm } from "./RegisterForm";
import { RegisterSidebar } from "./RegisterSidebar";

export interface RegisterPageViewProps {
  context: RegisterServerContext;
}

/**
 * Split-screen feature view combining the SSR showcase panel and interactive form.
 */
export function RegisterPageView({ context }: RegisterPageViewProps) {
  return (
    <main className="relative min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:flex lg:items-center lg:px-8 lg:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.08),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.08),transparent_45%)]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5 flex">
          <RegisterSidebar context={context} />
        </div>

        <div className="lg:col-span-7 flex items-center">
          <div className="w-full">
            <RegisterForm context={context} />
          </div>
        </div>
      </div>
    </main>
  );
}
