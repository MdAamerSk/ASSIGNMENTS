"use client";

import React from "react";
import { Check, Circle } from "lucide-react";
import type { PasswordCheck } from "../types/auth.types";
import type { PasswordStrengthSummary } from "../schemas/register.schema";

export interface PasswordStrengthIndicatorProps {
  password: string;
  checks: PasswordCheck[];
  strength: PasswordStrengthSummary;
}

const TOTAL_SEGMENTS = 4;

/**
 * Displays a 4-segment strength meter and live checklist of password rules.
 */
export function PasswordStrengthIndicator({
  password,
  checks,
  strength,
}: PasswordStrengthIndicatorProps) {
  const filledSegments =
    !password
      ? 0
      : strength.metCount <= 2
        ? 1
        : strength.metCount === 3
          ? 2
          : strength.metCount === 4
            ? 3
            : 4;

  return (
    <div className="space-y-2.5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-600">Password strength</span>
        <span className={`font-semibold ${strength.textColorClass}`}>
          {strength.label}
        </span>
      </div>

      <div
        className="grid grid-cols-4 gap-1.5"
        aria-label={`Password strength: ${strength.label}`}
      >
        {Array.from({ length: TOTAL_SEGMENTS }).map((_, index) => {
          const active = index < filledSegments;
          return (
            <div
              key={index}
              className={[
                "h-1.5 rounded-full transition-all duration-200",
                active ? strength.barColorClass : "bg-slate-200",
              ].join(" ")}
            />
          );
        })}
      </div>

      <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {checks.map((check) => (
          <li
            key={check.id}
            className={[
              "flex items-center gap-1.5 text-xs transition-colors duration-150",
              check.met ? "font-medium text-emerald-700" : "text-slate-500",
            ].join(" ")}
          >
            {check.met ? (
              <Check
                className="h-3.5 w-3.5 shrink-0 text-emerald-600"
                aria-hidden="true"
              />
            ) : (
              <Circle
                className="h-3 w-3 shrink-0 text-slate-300"
                aria-hidden="true"
              />
            )}
            <span>{check.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
