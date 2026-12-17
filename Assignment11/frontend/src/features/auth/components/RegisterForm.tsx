"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  RotateCcw,
  ShieldCheck,
  User,
} from "lucide-react";
import { Alert, Button, Card, Input } from "@/shared/components/ui";
import { useRegister } from "../hooks/useRegister";
import type { RegisterServerContext } from "../types/auth.types";
import { PasswordStrengthIndicator } from "./PasswordStrengthIndicator";

export interface RegisterFormProps {
  context: RegisterServerContext;
}

/**
 * Client-interactive registration form hydrated inside the SSR register page.
 */
export function RegisterForm({ context }: RegisterFormProps) {
  const {
    values,
    fieldErrors,
    showPassword,
    showConfirmPassword,
    isSubmitting,
    serverError,
    registeredUser,
    passwordChecks,
    passwordStrength,
    passwordsMatch,
    setFieldValue,
    handleBlur,
    handleSubmit,
    togglePassword,
    toggleConfirmPassword,
    resetForm,
  } = useRegister();

  if (registeredUser) {
    return (
      <Card className="p-6 sm:p-8">
        <div className="space-y-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Account created
            </h2>
            <p className="text-sm text-slate-600">
              Welcome aboard,{" "}
              <span className="font-semibold text-slate-900">
                {registeredUser.name}
              </span>
              . Your account has been registered and secured.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-xs text-slate-600 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Name</span>
              <span className="font-medium text-slate-900">
                {registeredUser.name}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Email</span>
              <span className="font-medium text-slate-900">
                {registeredUser.email}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">User ID</span>
              <span className="font-mono text-[11px] text-slate-700">
                {registeredUser.id}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Link
              href="/login"
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              <span>Continue to Sign In</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Button
              variant="secondary"
              onClick={resetForm}
              className="sm:w-auto"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Register another</span>
            </Button>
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
            Create your account
          </h2>
          <p className="text-sm text-slate-500">
            Enter your details below to register for {context.appName}.
          </p>
        </div>

        {context.hasRefreshCookie && (
          <Alert variant="info" title="Active session detected">
            A refresh session cookie is already present in your browser. Creating
            a new account will replace it.
          </Alert>
        )}

        {serverError && (
          <Alert variant="error" title="Registration could not be completed">
            {serverError}
          </Alert>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            label="Full name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Ameer Hamza"
            required
            value={values.name}
            error={fieldErrors.name}
            onChange={(e) => setFieldValue("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            leftIcon={<User className="h-4 w-4" />}
          />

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

          <div className="space-y-2.5">
            <Input
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a strong password"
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

            <PasswordStrengthIndicator
              password={values.password}
              checks={passwordChecks}
              strength={passwordStrength}
            />
          </div>

          <Input
            label="Confirm password"
            name="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Re-enter your password"
            required
            value={values.confirmPassword}
            error={fieldErrors.confirmPassword}
            onChange={(e) => setFieldValue("confirmPassword", e.target.value)}
            onBlur={() => handleBlur("confirmPassword")}
            leftIcon={<KeyRound className="h-4 w-4" />}
            rightSlot={
              <div className="flex items-center gap-1">
                {passwordsMatch && !fieldErrors.confirmPassword && (
                  <CheckCircle2
                    className="h-4 w-4 text-emerald-500"
                    aria-label="Passwords match"
                  />
                )}
                <button
                  type="button"
                  onClick={toggleConfirmPassword}
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            }
          />

          <div className="space-y-1.5 pt-1">
            <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-slate-600">
              <input
                type="checkbox"
                name="acceptTerms"
                checked={values.acceptTerms}
                onChange={(e) => setFieldValue("acceptTerms", e.target.checked)}
                onBlur={() => handleBlur("acceptTerms")}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span>
                I agree to the{" "}
                <a
                  href="#terms"
                  onClick={(e) => e.preventDefault()}
                  className="font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  href="#privacy"
                  onClick={(e) => e.preventDefault()}
                  className="font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
                >
                  Privacy Policy
                </a>
                .
              </span>
            </label>
            {fieldErrors.acceptTerms && (
              <p role="alert" className="text-xs font-medium text-rose-600">
                {fieldErrors.acceptTerms}
              </p>
            )}
          </div>

          <Button
            type="submit"
            isLoading={isSubmitting}
            loadingText="Creating account..."
            className="w-full"
          >
            <span>Create account</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </form>

        <div className="space-y-4 border-t border-slate-100 pt-5">
          <p className="text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
            >
              Sign in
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
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
            <span>Encrypted in transit • HTTP-only session cookies</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
