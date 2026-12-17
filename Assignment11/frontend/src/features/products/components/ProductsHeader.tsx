import React from "react";
import Link from "next/link";
import { LogIn, Package, ShieldCheck, UserPlus } from "lucide-react";

/**
 * Top navigation header for the products catalog experience.
 */
export function ProductsHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link
            href="/products"
            className="flex items-center gap-2.5 text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-200">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="text-base font-bold tracking-tight">AuthFlow</span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden sm:flex items-center gap-1">
            <Link
              href="/products"
              aria-current="page"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 px-3.5 py-2 text-sm font-semibold text-indigo-700"
            >
              <Package className="h-4 w-4" aria-hidden="true" />
              <span>Products</span>
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/login"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-50 hover:text-slate-900 sm:text-sm"
          >
            <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sign in</span>
          </Link>
          <Link
            href="/register"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700 sm:text-sm"
          >
            <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Create account</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
