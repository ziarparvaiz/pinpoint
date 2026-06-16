import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "accent" | "outline";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variant === "default" && "bg-white/[0.06] text-white/80 border border-white/10",
        variant === "accent" && "bg-accent/15 text-accent border border-accent/20",
        variant === "outline" && "border border-white/15 text-white/80",
        className
      )}
      {...props}
    />
  );
}
