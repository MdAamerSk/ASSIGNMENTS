"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { Alert, Button, Card, Input } from "@/shared/components/ui";
import { useLogin } from "../hooks/useLogin";
import type { LoginServerContext } from "../types/auth.types";

export interface LoginFormProps {
  context: LoginServerContext;
}

/**
 * Client-interactive sign-in form hydrated inside the SSR login page.
 */
export function LoginForm({ context }: LoginFormProps) {
  const {
    values,
    fieldErrors,
    showPassword,
    isSubmitting,
    serverError,
    session,
    setFieldValue,
    handleBlur,
    handleSubmit,
    togglePassword,
    resetForm,
  } = useLogin();

  if (session) {
    return (
      <Card className="p-6 sm:p-8">
        <div className="space-y-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Signed in
            </h2>
            <p className="text-sm text-slate-600">
              Welcome back,{" "}
              <span className="font-semibold text-slate-900">
                {session.user.name}
              </span>
              . Your session is now active.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-xs text-slate-600 space-y-2">
            <div className="flex items-center justify-between gap-4">
              <span className="text-slate-500">Name</span>
              <span className="font-medium text-slate-900">
                {session.user.name}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-slate-500">Email</span>
              <span className="font-medium text-slate-900">
                {session.user.email}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-slate-500">User ID</span>
              <span className="font-mono text-[11px] text-slate-700">
                {session.user.id}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-slate-200/80 pt-2">
              <span className="text-slate-500">Session status</span>
              <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Access token &amp; cookie active
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Button
              variant="secondary"
              onClick={resetForm}
              className="flex-1"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Sign in with another account</span>
            </Button>
            <Link
              href="/products"
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              <span>Browse products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 sm:p-8">
      <div className="space-y-6">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Sign in to {context.appName}
          </h2>
          <p className="text-sm text-slate-500">
            Enter your email and password to access your account.
          </p>
        </div>

        {context.hasRefreshCookie && (
          <Alert variant="info" title="Active session detected">
            A refresh session cookie is already present in your browser. Signing
            in will issue a fresh session.
          </Alert>
        )}

        {serverError && (
          <Alert variant="error" title="Sign in failed">
            {serverError}
          </Alert>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            label="Email address"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            value={values.email}
            error={fieldErrors.email}
            onChange={(e) => setFieldValue("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            leftIcon={<Mail className="h-4 w-4" />}
          />

          <Input
            label="Password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            required
            value={values.password}
            error={fieldErrors.password}
            onChange={(e) => setFieldValue("password", e.target.value)}
            onBlur={() => handleBlur("password")}
            leftIcon={<Lock className="h-4 w-4" />}
            rightSlot={
              <button
                type="button"
                onClick={togglePassword}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            }
          />

          <div className="flex items-center justify-between pt-1">
            <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-600">
              <input
                type="checkbox"
                name="rememberEmail"
                checked={values.rememberEmail}
                onChange={(e) =>
                  setFieldValue("rememberEmail", e.target.checked)
                }
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span>Remember my email</span>
            </label>
          </div>

          <Button
            type="submit"
            isLoading={isSubmitting}
            loadingText="Signing in..."
            className="w-full"
          >
            <span>Sign in</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </form>

        <div className="space-y-4 border-t border-slate-100 pt-5">
          <p className="text-center text-sm text-slate-600">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
            >
              Create account
            </Link>
            {" · "}
            <Link
              href="/products"
              className="font-semibold text-slate-700 hover:text-indigo-700 hover:underline"
            >
              View products
            </Link>
          </p>

          <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
            <ShieldCheck
              className="h-3.5 w-3.5 text-emerald-500"
              aria-hidden="true"
            />
            <span>Encrypted in transit • HTTP-only session cookies</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
