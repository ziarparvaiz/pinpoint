"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Github, MapPin, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavProps {
  onCtaClick: () => void;
}

export function Nav({ onCtaClick }: NavProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-bg/80 backdrop-blur-xl border-b border-white/[0.06]"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="group inline-flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent/15 border border-accent/25 text-accent transition-colors group-hover:bg-accent/25">
            <MapPin className="h-3.5 w-3.5" />
          </span>
          <span className="text-lg font-bold tracking-tight text-ink-primary">PinPoint</span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="https://github.com/ziarparvaiz/pinpoint"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="grid h-9 w-9 place-items-center rounded-lg text-ink-secondary hover:bg-white/[0.04] hover:text-ink-primary transition-all duration-200"
          >
            <Github className="h-4 w-4" />
          </Link>
          <button
            onClick={onCtaClick}
            className="group inline-flex items-center gap-1 rounded-lg bg-accent px-3.5 py-1.5 text-sm font-medium text-white shadow-glow transition-all duration-200 hover:bg-accent-hover active:scale-[0.98]"
          >
            Try it free
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
