import React from "react";
import { cn } from "@/lib/utils";

export function Button({
  variant = "primary",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "accent" | "secondary" | "ghost";
}) {
  const styles = {
    primary: "dsc-btn-primary",
    accent: "dsc-btn-accent",
    secondary: "dsc-btn-secondary",
    ghost: "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-dsc-forest hover:bg-dsc-sage/70 transition",
  };
  return <button className={cn(styles[variant], className)} {...props} />;
}

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("dsc-card p-6", className)}>{children}</div>;
}

export function Badge({
  tone = "sage",
  className,
  children,
}: {
  tone?: "sage" | "orange" | "neutral" | "forest";
  className?: string;
  children: React.ReactNode;
}) {
  const tones = {
    sage: "bg-dsc-sage text-dsc-forest border-emerald-200",
    orange: "bg-dsc-orange-soft text-orange-800 border-orange-200",
    neutral: "bg-slate-100 text-slate-700 border-slate-200",
    forest: "bg-dsc-forest text-white border-dsc-forest",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function Input({
  label,
  id,
  error,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
}) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="dsc-label">
          {label} {props.required && <span className="text-dsc-orange">*</span>}
        </label>
      )}
      <input id={id} className={cn("dsc-input", error && "border-rose-500", className)} {...props} />
      {error && <p className="mt-1 text-xs text-rose-700">{error}</p>}
    </div>
  );
}

export function Select({
  label,
  id,
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
}) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="dsc-label">
          {label} {props.required && <span className="text-dsc-orange">*</span>}
        </label>
      )}
      <select id={id} className={cn("dsc-input", className)} {...props}>
        {children}
      </select>
    </div>
  );
}
