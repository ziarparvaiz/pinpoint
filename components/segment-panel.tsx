"use client";

import { useMemo, useState } from "react";
import { Download, MapPin, Search, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Segment, Customer } from "@/lib/types";
import { exportCustomers } from "@/lib/csv-export";

interface SegmentPanelProps {
  segments: Segment[];
  customers: Customer[];
  activeSegmentId: string | null;
  onSelect: (segmentId: string | null) => void;
}

// Deterministic accent color from a string — used for the small color dot
// next to each segment (and matched by city in the table view).
export function colorForKey(key: string): string {
  const palette = [
    "#d97757",
    "#e8956a",
    "#a78bfa",
    "#60a5fa",
    "#34d399",
    "#f472b6",
    "#fbbf24",
    "#22d3ee",
    "#fb7185",
    "#94a3b8",
  ];
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return palette[hash % palette.length];
}

export function SegmentPanel({
  segments,
  customers,
  activeSegmentId,
  onSelect,
}: SegmentPanelProps) {
  const [query, setQuery] = useState("");

  const total = customers.length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return segments;
    return segments.filter((s) => s.label.toLowerCase().includes(q));
  }, [segments, query]);

  const handleExportAll = () => {
    exportCustomers("pinpoint-customers.csv", customers);
  };

  const handleExportSegment = (e: React.MouseEvent, segment: Segment) => {
    e.stopPropagation();
    const filename = `pinpoint-${segment.city.toLowerCase().replace(/\s+/g, "-")}-${segment.state
      .toLowerCase()
      .replace(/\s+/g, "-")}.csv`;
    exportCustomers(filename, segment.customers);
  };

  return (
    <div className="flex flex-col rounded-2xl border border-white/[0.06] bg-bg-card overflow-hidden">
      <div className="border-b border-white/[0.06] px-5 py-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-ink-primary">
            Segments{" "}
            <span className="text-ink-muted font-normal">({segments.length})</span>
          </h3>
        </div>
        <div className="relative mt-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ink-muted" />
          <input
            type="text"
            placeholder="Filter segments…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 pl-9 text-sm text-ink-primary placeholder:text-ink-muted transition-colors hover:bg-white/[0.06] focus:bg-white/[0.06] focus:border-accent/40"
          />
        </div>
      </div>

      <div className="max-h-[520px] overflow-y-auto p-2">
        {/* All customers row */}
        <button
          onClick={() => onSelect(null)}
          className={cn(
            "w-full text-left rounded-xl px-4 py-3 transition-all border",
            activeSegmentId === null
              ? "bg-accent/10 border-accent/30"
              : "border-transparent hover:bg-white/[0.03] hover:border-white/[0.06]"
          )}
        >
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "grid h-7 w-7 place-items-center rounded-lg border transition-colors",
                activeSegmentId === null
                  ? "bg-accent/15 border-accent/30 text-accent"
                  : "bg-white/[0.04] border-white/[0.08] text-ink-secondary"
              )}
            >
              <Users className="h-3.5 w-3.5" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-ink-primary">All customers</div>
              <div className="text-xs text-ink-muted mt-0.5">{total} total</div>
            </div>
          </div>
        </button>

        <div className="my-2 h-px bg-white/[0.04]" />

        {filtered.length === 0 ? (
          <div className="px-4 py-12 text-center text-sm text-ink-muted">
            <MapPin className="mx-auto mb-2 h-5 w-5 text-ink-muted/60" />
            {segments.length === 0 ? "Geocoding in progress…" : "No matching segments"}
          </div>
        ) : (
          <div className="space-y-0.5">
            {filtered.map((segment) => {
              const isActive = activeSegmentId === segment.id;
              const pct = total > 0 ? Math.round((segment.count / total) * 100) : 0;
              const color = colorForKey(`${segment.city}|${segment.state}`);
              return (
                <button
                  key={segment.id}
                  onClick={() => onSelect(isActive ? null : segment.id)}
                  className={cn(
                    "w-full text-left rounded-xl px-4 py-3 transition-all border",
                    isActive
                      ? "bg-accent/10 border-accent/30"
                      : "border-transparent hover:bg-white/[0.03] hover:border-white/[0.06]"
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2 w-2 rounded-full flex-shrink-0"
                          style={{ backgroundColor: color }}
                        />
                        <span className="text-sm font-medium text-ink-primary truncate">
                          {segment.label}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-xs text-ink-muted">
                        <span>{segment.count} customers</span>
                        <span className="text-ink-muted/40">·</span>
                        <span className="tabular-nums">{pct}%</span>
                      </div>
                      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/[0.05]">
                        <div
                          className="h-full rounded-full transition-[width] duration-700 ease-out"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: isActive ? "#d97757" : "rgba(217,119,87,0.5)",
                          }}
                        />
                      </div>
                    </div>
                    <button
                      onClick={(e) => handleExportSegment(e, segment)}
                      className={cn(
                        "grid h-7 w-7 place-items-center rounded-md transition-colors flex-shrink-0",
                        isActive
                          ? "text-accent hover:bg-accent/15"
                          : "text-ink-muted hover:text-ink-primary hover:bg-white/[0.06]"
                      )}
                      aria-label={`Export ${segment.label}`}
                    >
                      <Download className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="border-t border-white/[0.06] p-3">
        <button
          onClick={handleExportAll}
          disabled={customers.length === 0}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white shadow-glow transition-all hover:bg-accent-hover hover:shadow-glow-lg active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none"
        >
          <Download className="h-3.5 w-3.5" />
          Export all as CSV
        </button>
      </div>
    </div>
  );
}
