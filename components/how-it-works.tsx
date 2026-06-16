"use client";

import { Upload, MapPin, Download } from "lucide-react";
import { useReveal } from "@/lib/hooks/use-reveal";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    n: "01",
    icon: Upload,
    title: "Upload",
    body: "Drop your CSV with customer names, emails, and addresses. We handle the rest.",
  },
  {
    n: "02",
    icon: MapPin,
    title: "Visualize",
    body: "See every customer on an interactive map. Clusters show density. Click to explore.",
  },
  {
    n: "03",
    icon: Download,
    title: "Segment & Export",
    body: "Auto-grouped by city and area. Export any segment as CSV in one click.",
  },
];

export function HowItWorks() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section className="relative border-y border-white/[0.05] bg-white/[0.005]">
      <div className="container py-24 md:py-32">
        <div ref={ref} className={cn("reveal", visible && "is-visible")}>
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">
              How it works
            </div>
            <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-ink-primary">
              From spreadsheet to insight in three steps
            </h2>
            <p className="mt-4 text-base md:text-lg text-ink-secondary leading-relaxed">
              No setup. No configuration. No friction.
            </p>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <div
                key={step.title}
                className="group relative rounded-2xl border border-white/[0.06] bg-bg-card p-8 transition-all duration-300 hover:border-white/[0.10] hover:bg-bg-elevated/60 hover:-translate-y-0.5"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {/* hover accent top border */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="flex items-start justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 border border-accent/20 text-accent transition-transform duration-300 group-hover:scale-105">
                    <step.icon className="h-5 w-5" />
                  </div>
                  <span className="text-5xl font-bold text-accent/15 leading-none select-none">
                    {step.n}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-ink-primary">{step.title}</h3>
                <p className="mt-2 text-sm text-ink-secondary leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
