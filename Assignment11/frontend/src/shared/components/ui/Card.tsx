import React from "react";

export interface CardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Elevated surface container for auth and feature views.
 */
export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={[
        "rounded-2xl border border-slate-200/90 bg-white shadow-xl shadow-slate-200/60",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
