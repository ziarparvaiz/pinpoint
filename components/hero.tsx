"use client";

import Link from "next/link";
import { ArrowRight, Lock, Sparkles } from "lucide-react";
import { HeroMockup } from "@/components/hero-mockup";

interface HeroProps {
  onCtaClick: () => void;
}

export function Hero({ onCtaClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden pt-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 accent-glow -z-10" />
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-pattern -z-10" />

      <div className="container pt-20 pb-24 sm:pt-28 sm:pb-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-ink-secondary animate-fade-in backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            <span>100% free &amp; open source</span>
          </div>

          <h1 className="text-balance text-5xl md:text-7xl font-bold tracking-tight leading-[1.02] animate-fade-up">
            <span className="block text-ink-primary">Your customers are in a spreadsheet.</span>
            <span className="block text-gradient-accent">They should be on a map.</span>
          </h1>

          <p
            className="mx-auto mt-7 max-w-2xl text-pretty text-lg md:text-xl text-ink-secondary leading-relaxed animate-fade-up"
            style={{ animationDelay: "120ms" }}
          >
            Upload your customer data. See exactly where they are. Segment by area. Export in one
            click. No signup. No API keys. Just answers.
          </p>

          <div
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-up"
            style={{ animationDelay: "240ms" }}
          >
            <button
              onClick={onCtaClick}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-8 py-3 text-base font-medium text-white shadow-glow transition-all duration-200 hover:bg-accent-hover hover:shadow-glow-lg active:scale-[0.98]"
            >
              Try it now — it&apos;s free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <Link
              href="https://github.com/ziarparvaiz/pinpoint"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-8 py-3 text-base font-medium text-ink-primary transition-all duration-200 hover:bg-white/[0.08] hover:border-white/15 active:scale-[0.98]"
            >
              View on GitHub
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <p
            className="mt-6 inline-flex items-center gap-1.5 text-sm text-ink-muted animate-fade-up"
            style={{ animationDelay: "340ms" }}
          >
            <Lock className="h-3.5 w-3.5" />
            Your data never leaves your browser
          </p>
        </div>

        <div
          className="relative mx-auto mt-16 sm:mt-20 max-w-5xl animate-fade-up"
          style={{ animationDelay: "420ms" }}
        >
          <HeroMockup />
        </div>
      </div>
    </section>
  );
}
