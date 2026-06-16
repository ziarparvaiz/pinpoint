"use client";

import { Lock, Layers, Download, Code2 } from "lucide-react";
import { useReveal } from "@/lib/hooks/use-reveal";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    icon: Lock,
    title: "100% Private",
    body: "Your data never leaves your browser. No servers. No databases. No tracking.",
  },
  {
    icon: Layers,
    title: "Auto-Segmentation",
    body: "Customers are automatically grouped by city and region. No manual work.",
  },
  {
    icon: Download,
    title: "One-Click Export",
    body: "Download any customer segment as a clean CSV. Ready for your next campaign.",
  },
  {
    icon: Code2,
    title: "Open Source",
    body: "Built with Next.js, MapLibre, and shadcn/ui. Fork it. Customize it. Make it yours.",
  },
];

export function FeatureGrid() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section className="border-t border-white/[0.05]">
      <div className="container py-24 md:py-32">
        <div ref={ref} className={cn("reveal", visible && "is-visible")}>
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">
              Why PinPoint
            </div>
            <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-ink-primary">
              Built for owners who don&apos;t have time
            </h2>
            <p className="mt-4 text-base md:text-lg text-ink-secondary leading-relaxed">
              No accounts. No data exhaust. Just a tool that gets out of your way.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  body,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
}) {
  return (
    <div className="group relative rounded-2xl bg-bg-card p-7 transition-all duration-300 hover:-translate-y-0.5">
      {/* gradient border on hover */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-2xl p-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(135deg, rgba(217,119,87,0.6), rgba(255,255,255,0.05) 40%, rgba(217,119,87,0.3))",
          WebkitMask:
            "linear-gradient(#000, #000) content-box, linear-gradient(#000, #000)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <div className="absolute inset-0 rounded-2xl border border-white/[0.06] transition-opacity duration-300 group-hover:opacity-0" />

      <div className="relative">
        <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-accent/10 border border-accent/20 text-accent transition-transform duration-300 group-hover:scale-105">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-semibold text-ink-primary">{title}</h3>
        <p className="mt-2 text-sm text-ink-secondary leading-relaxed">{body}</p>
      </div>
    </div>
  );
}
