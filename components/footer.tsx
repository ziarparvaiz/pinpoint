"use client";

import Link from "next/link";
import { ArrowRight, Github, MapPin, Twitter, Globe } from "lucide-react";
import { useReveal } from "@/lib/hooks/use-reveal";
import { cn } from "@/lib/utils";

export function Footer() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.05]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_50%_60%_at_50%_100%,rgba(217,119,87,0.12),transparent_60%)]"
      />
      <div className="container py-24 md:py-32">
        <div ref={ref} className={cn("reveal", visible && "is-visible")}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-ink-primary text-balance">
              Need something built like this?
            </h2>
            <p className="mt-5 text-base md:text-lg text-ink-secondary">
              Built by Ziar Parvaiz. I build production SaaS apps in 14 days.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="https://cal.com/pziar/30min"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-8 py-3 text-base font-medium text-white shadow-glow transition-all duration-200 hover:bg-accent-hover hover:shadow-glow-lg active:scale-[0.98]"
              >
                Book a free call
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="https://github.com/ziarparvaiz/pinpoint"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-8 py-3 text-base font-medium text-ink-primary transition-all duration-200 hover:bg-white/[0.08] hover:border-white/15 active:scale-[0.98]"
              >
                <Github className="h-4 w-4" />
                Star on GitHub
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-white/[0.05] pt-8 sm:flex-row">
          <div className="flex items-center gap-2 text-ink-secondary">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-accent/15 border border-accent/20 text-accent">
              <MapPin className="h-3 w-3" />
            </span>
            <span className="text-sm font-medium">PinPoint</span>
            <span className="text-xs text-ink-muted ml-2">
              © 2025 · MIT License
            </span>
          </div>
          <div className="flex items-center gap-5 text-xs text-ink-muted">
            <Link
              href="https://x.com/ziarparvaiz"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-ink-primary transition-colors"
            >
              <Twitter className="h-3.5 w-3.5" />
              @ziarparvaiz
            </Link>
            <Link
              href="https://github.com/ziarparvaiz/pinpoint"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-ink-primary transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </Link>
            <Link
              href="https://ziarparvaiz.dev"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-ink-primary transition-colors"
            >
              <Globe className="h-3.5 w-3.5" />
              ziarparvaiz.dev
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
