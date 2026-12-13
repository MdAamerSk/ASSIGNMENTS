import React from "react";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";

type AlertVariant = "error" | "success" | "info";

export interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const ALERT_STYLES: Record<
  AlertVariant,
  { container: string; icon: React.ComponentType<{ className?: string }> }
> = {
  error: {
    container: "border-rose-200 bg-rose-50 text-rose-800",
    icon: AlertCircle,
  },
  success: {
    container: "border-emerald-200 bg-emerald-50 text-emerald-800",
    icon: CheckCircle2,
  },
  info: {
    container: "border-indigo-200 bg-indigo-50 text-indigo-800",
    icon: Info,
  },
};

/**
 * Status banner for displaying server validation errors, success, or contextual info.
 */
export function Alert({
  variant = "info",
  title,
  children,
  className = "",
}: AlertProps) {
  const { container, icon: Icon } = ALERT_STYLES[variant];

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={[
        "flex items-start gap-3 rounded-xl border px-3.5 py-3 text-sm",
        container,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div className="min-w-0 flex-1 space-y-0.5">
        {title && <p className="font-semibold leading-5">{title}</p>}
        <div className="text-xs leading-5 opacity-95">{children}</div>
      </div>
    </div>
  );
}
