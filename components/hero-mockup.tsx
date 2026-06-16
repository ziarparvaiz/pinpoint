"use client";

import { useEffect, useState } from "react";
import { Users, MapPin, Check } from "lucide-react";
import { useCountUp } from "@/lib/hooks/use-reveal";

const SEGMENTS = [
  { name: "Columbia, MD", count: 9, pct: 22 },
  { name: "Baltimore, MD", count: 6, pct: 15 },
  { name: "Washington, DC", count: 5, pct: 13 },
  { name: "Annapolis, MD", count: 4, pct: 10 },
  { name: "Silver Spring, MD", count: 4, pct: 10 },
];

// (x%, y%) positions within the map area. First 8 also render on mobile.
const PINS: Array<{ x: number; y: number; pulse?: boolean }> = [
  { x: 18, y: 36 },
  { x: 24, y: 30, pulse: true },
  { x: 30, y: 44 },
  { x: 36, y: 38 },
  { x: 42, y: 28 },
  { x: 48, y: 46 },
  { x: 56, y: 40 },
  { x: 64, y: 34 },
  // tablet+ only:
  { x: 22, y: 52 },
  { x: 32, y: 60 },
  { x: 44, y: 62 },
  { x: 50, y: 30, pulse: true },
  { x: 60, y: 56 },
  { x: 68, y: 50 },
  { x: 74, y: 38 },
  { x: 80, y: 46 },
  { x: 84, y: 30 },
  { x: 88, y: 56, pulse: true },
];

// Cluster sits in the middle, "24" inside.
const CLUSTER = { x: 52, y: 36 };
// Popup pinned to one of the early pins.
const POPUP = { pinIndex: 3, name: "Sarah Mitchell", area: "Columbia, MD" };

const SEGMENT_BASE_DELAY = 300;
const SEGMENT_STAGGER = 180;
const PIN_BASE_DELAY = 500;
const PIN_STAGGER = 110;
const CLUSTER_DELAY = 1000;
const STATS_DELAY = 1800;
const POPUP_DELAY = 2400;

export function HeroMockup() {
  const [countsStart, setCountsStart] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setCountsStart(true), STATS_DELAY);
    return () => clearTimeout(t);
  }, []);

  const customers = useCountUp(40, 1400, countsStart);
  const areas = useCountUp(8, 1400, countsStart);
  const geocoded = useCountUp(100, 1400, countsStart);

  return (
    <div className="relative isolate">
      {/* soft glow behind */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[60%] w-[80%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse,rgba(217,119,87,0.10)_0%,transparent_70%)] blur-2xl"
      />

      <div
        className="hero-mockup-tilt hero-mockup-mask relative z-10 animate-mockup-rise opacity-0"
        style={{ animationDelay: "100ms" }}
      >
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-bg-card shadow-2xl shadow-black/60">
          {/* Browser chrome */}
          <div className="flex items-center gap-3 border-b border-white/[0.06] bg-bg-card px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="ml-2 flex-1 max-w-xs">
              <div className="flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.04] px-2.5 py-1 text-[10px] text-ink-muted">
                <svg
                  className="h-2.5 w-2.5 text-ok"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 10V6a4 4 0 118 0v4M4 10h12v8H4v-8z"
                  />
                </svg>
                pinpoint.dev
              </div>
            </div>
            <div className="w-12" />
          </div>

          {/* Body: sidebar + map */}
          <div className="grid grid-cols-1 sm:grid-cols-[12rem_1fr] gap-3 p-3 bg-bg-deep">
            {/* Sidebar */}
            <aside className="hidden sm:block w-48 rounded-xl border border-white/[0.06] bg-[#0d0d0f] p-3">
              <div className="text-[10px] uppercase tracking-widest text-ink-muted font-medium">
                Segments
              </div>
              <div className="mt-3 space-y-1.5">
                {SEGMENTS.map((seg, i) => {
                  const active = i === 0;
                  return (
                    <div
                      key={seg.name}
                      className="row-slide opacity-0"
                      style={{
                        animation: `row-slide 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards`,
                        animationDelay: `${SEGMENT_BASE_DELAY + i * SEGMENT_STAGGER}ms`,
                      }}
                    >
                      <div
                        className={
                          active
                            ? "rounded-md border border-accent/30 bg-accent/10 px-2 py-1.5"
                            : "rounded-md border border-transparent px-2 py-1.5"
                        }
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-medium text-ink-primary truncate">
                            {seg.name}
                          </span>
                          <span className="text-[10px] text-ink-muted tabular-nums">
                            {seg.count}
                          </span>
                        </div>
                        <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.05]">
                          <div
                            className="h-full rounded-full bg-accent transition-[width] duration-700 ease-out"
                            style={{
                              width: `${seg.pct * 3}%`,
                              opacity: active ? 1 : 0.55,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </aside>

            {/* Map */}
            <div className="relative h-[240px] sm:h-[280px] md:h-[320px] overflow-hidden rounded-xl border border-white/[0.06] bg-[#0a0a0c]">
              <MapBackground />

              {PINS.map((pin, i) => {
                const mobileVisible = i < 8;
                return (
                  <div
                    key={i}
                    className={
                      "absolute -translate-x-1/2 -translate-y-1/2 opacity-0 " +
                      (mobileVisible ? "" : "hidden sm:block")
                    }
                    style={{
                      left: `${pin.x}%`,
                      top: `${pin.y}%`,
                      animation: `pin-pop 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) forwards`,
                      animationDelay: `${PIN_BASE_DELAY + i * PIN_STAGGER}ms`,
                    }}
                  >
                    <div className="relative">
                      {pin.pulse && (
                        <span
                          aria-hidden
                          className="absolute left-1/2 top-1/2 block h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/45 animate-pulse-ring"
                          style={{ animationDelay: `${PIN_BASE_DELAY + 2500}ms` }}
                        />
                      )}
                      <span className="relative block h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-accent/30 shadow-[0_0_12px_rgba(217,119,87,0.6)]" />
                    </div>
                  </div>
                );
              })}

              {/* Cluster */}
              <div
                className="absolute -translate-x-1/2 -translate-y-1/2 opacity-0"
                style={{
                  left: `${CLUSTER.x}%`,
                  top: `${CLUSTER.y}%`,
                  animation: `pin-pop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards`,
                  animationDelay: `${CLUSTER_DELAY}ms`,
                }}
              >
                <div className="grid h-10 w-10 place-items-center rounded-full border-2 border-accent bg-accent/20 text-xs font-semibold text-white shadow-[0_0_24px_rgba(217,119,87,0.5)] backdrop-blur-sm">
                  24
                </div>
              </div>

              {/* Popup card */}
              <div
                className="absolute -translate-x-1/2 -translate-y-full opacity-0 pointer-events-none"
                style={{
                  left: `${PINS[POPUP.pinIndex].x + 6}%`,
                  top: `${PINS[POPUP.pinIndex].y - 4}%`,
                  animation: `fade-in 0.5s ease-out forwards`,
                  animationDelay: `${POPUP_DELAY}ms`,
                }}
              >
                <div className="rounded-lg border border-white/10 bg-[#1a1a1d] px-3 py-2 shadow-xl">
                  <div className="text-[11px] font-semibold text-ink-primary">{POPUP.name}</div>
                  <div className="text-[10px] text-ink-muted mt-0.5">{POPUP.area}</div>
                </div>
                {/* tail */}
                <div className="mx-auto h-2 w-2 -translate-y-1 rotate-45 border-b border-r border-white/10 bg-[#1a1a1d]" />
              </div>
            </div>
          </div>

          {/* Stats bar */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/[0.06] bg-bg-card px-4 py-3 text-[11px] text-ink-secondary">
            <Stat icon={Users}>
              <span className="tabular-nums text-ink-primary font-medium">{customers}</span>
              <span className="text-ink-muted">Customers</span>
            </Stat>
            <span className="text-ink-muted">•</span>
            <Stat icon={MapPin}>
              <span className="tabular-nums text-ink-primary font-medium">{areas}</span>
              <span className="text-ink-muted">Areas</span>
            </Stat>
            <span className="text-ink-muted">•</span>
            <Stat icon={Check} tone="ok">
              <span className="tabular-nums text-ink-primary font-medium">{geocoded}%</span>
              <span className="text-ink-muted">Geocoded</span>
            </Stat>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({
  icon: Icon,
  tone = "accent",
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  tone?: "accent" | "ok";
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <Icon className={tone === "ok" ? "h-3 w-3 text-ok" : "h-3 w-3 text-accent"} />
      {children}
    </span>
  );
}

function MapBackground() {
  return (
    <>
      {/* slow-panning grid */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full animate-grid-pan"
        viewBox="0 0 200 100"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id="hm-grid" width="14" height="14" patternUnits="userSpaceOnUse">
            <path
              d="M 14 0 L 0 0 0 14"
              fill="none"
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="0.4"
            />
          </pattern>
          <radialGradient id="hm-glow" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="rgba(217,119,87,0.10)" />
            <stop offset="100%" stopColor="rgba(217,119,87,0)" />
          </radialGradient>
        </defs>
        <rect x="-10" y="-10" width="220" height="120" fill="url(#hm-grid)" />
        <rect x="0" y="0" width="200" height="100" fill="url(#hm-glow)" />
      </svg>

      {/* faint topographic curves */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
        viewBox="0 0 100 56"
        preserveAspectRatio="none"
      >
        <path
          d="M 0 22 Q 25 14, 50 22 T 100 18"
          fill="none"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="0.18"
        />
        <path
          d="M 0 32 Q 30 24, 55 32 T 100 28"
          fill="none"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="0.18"
        />
        <path
          d="M 0 44 Q 25 36, 50 44 T 100 40"
          fill="none"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="0.18"
        />
      </svg>
    </>
  );
}
