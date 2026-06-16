"use client";

import { Users, MapPin, CheckCircle2, AlertCircle } from "lucide-react";
import { useCountUp, useReveal } from "@/lib/hooks/use-reveal";
import { cn } from "@/lib/utils";

interface StatsBarProps {
  totalCustomers: number;
  areasFound: number;
  geocoded: number;
  failed: number;
}

export function StatsBar({ totalCustomers, areasFound, geocoded, failed }: StatsBarProps) {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold: 0.2 });

  const stats = [
    {
      key: "total",
      label: "Total customers",
      value: totalCustomers,
      Icon: Users,
      tone: "neutral" as const,
    },
    {
      key: "areas",
      label: "Areas found",
      value: areasFound,
      Icon: MapPin,
      tone: "accent" as const,
    },
    {
      key: "geocoded",
      label: "Geocoded",
      value: geocoded,
      Icon: CheckCircle2,
      tone: "ok" as const,
    },
    {
      key: "failed",
      label: "Failed",
      value: failed,
      Icon: AlertCircle,
      tone: "bad" as const,
      hideWhenZero: true,
    },
  ];

  return (
    <div
      ref={ref}
      className={cn(
        "grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4",
        "reveal",
        visible && "is-visible"
      )}
    >
      {stats
        .filter((s) => !(s.hideWhenZero && s.value === 0))
        .map(({ key, ...rest }) => (
          <StatCard key={key} {...rest} start={visible} />
        ))}
    </div>
  );
}

function StatCard({
  label,
  value,
  Icon,
  tone,
  start,
}: {
  label: string;
  value: number;
  Icon: React.ComponentType<{ className?: string }>;
  tone: "neutral" | "accent" | "ok" | "bad";
  start: boolean;
}) {
  const counted = useCountUp(value, 900, start);

  const iconStyle =
    tone === "accent"
      ? "bg-accent/10 border-accent/20 text-accent"
      : tone === "ok"
      ? "bg-ok/10 border-ok/20 text-ok"
      : tone === "bad"
      ? "bg-bad/10 border-bad/20 text-bad"
      : "bg-white/[0.04] border-white/[0.08] text-ink-secondary";

  const dot =
    tone === "ok" ? "bg-ok" : tone === "bad" ? "bg-bad" : tone === "accent" ? "bg-accent" : null;

  return (
    <div className="group rounded-xl border border-white/[0.06] bg-bg-card px-5 py-4 transition-all duration-200 hover:border-white/[0.10] hover:bg-bg-elevated/60">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-ink-muted font-medium">
            {dot && <span className={cn("h-1.5 w-1.5 rounded-full", dot)} />}
            <span>{label}</span>
          </div>
          <div className="mt-1.5 text-2xl font-bold text-ink-primary tabular-nums">{counted}</div>
        </div>
        <div
          className={cn(
            "grid h-8 w-8 place-items-center rounded-lg border transition-transform group-hover:scale-105",
            iconStyle
          )}
        >
          <Icon className="h-4 w-4" />
        </div>
      </div>
    </div>
  );
}
