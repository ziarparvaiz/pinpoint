"use client";

import { useRef, useState } from "react";
import {
  UploadCloud,
  FileText,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { GeocodeStatus } from "@/lib/types";

interface CsvUploadProps {
  onFileSelected: (file: File) => void;
  onLoadSample: () => void;
  status: GeocodeStatus;
  loadedCount: number;
  hasData: boolean;
  onReset: () => void;
  parseError: string | null;
}

export function CsvUpload({
  onFileSelected,
  onLoadSample,
  status,
  loadedCount,
  hasData,
  onReset,
  parseError,
}: CsvUploadProps) {
  const [dragging, setDragging] = useState(false);
  const [showFormat, setShowFormat] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    if (!file.name.toLowerCase().endsWith(".csv")) return;
    onFileSelected(file);
  };

  const geocoding = status.phase === "geocoding";

  // Loading / geocoding view
  if (hasData && geocoding && status.phase === "geocoding") {
    const pct = Math.round((status.done / Math.max(1, status.total)) * 100);
    return (
      <div className="rounded-2xl border border-white/[0.06] bg-bg-card p-6 md:p-8">
        <div className="flex items-center gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent/10 border border-accent/20 text-accent">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-base font-semibold text-ink-primary flex items-baseline gap-2">
              <span>Geocoding customers</span>
              <span className="text-accent tabular-nums">
                {status.done}
                <span className="text-ink-muted"> / {status.total}</span>
              </span>
              <DotPulse />
            </div>
            <div className="text-sm text-ink-secondary mt-0.5">
              {status.failed > 0
                ? `${status.failed} address${status.failed === 1 ? "" : "es"} couldn't be located`
                : "Pins are appearing on the map as we go"}
            </div>
          </div>
          <button
            onClick={onReset}
            className="hidden sm:inline-flex h-9 items-center rounded-lg border border-white/10 bg-white/[0.04] px-3 text-xs text-ink-secondary hover:bg-white/[0.08] hover:text-ink-primary transition-all"
          >
            Cancel
          </button>
        </div>
        <div className="mt-5 relative h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className="h-full shimmer rounded-full transition-[width] duration-500 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    );
  }

  if (hasData) {
    const complete = status.phase === "complete" ? status : null;
    return (
      <div className="rounded-2xl border border-white/[0.06] bg-bg-card p-6 md:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-ok/10 border border-ok/20 text-ok">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <div className="text-base font-semibold text-ink-primary">
                {loadedCount} customers loaded
              </div>
              <div className="text-sm text-ink-secondary mt-0.5">
                {complete?.failed
                  ? `${complete.failed} address${complete.failed === 1 ? "" : "es"} couldn't be located`
                  : "All addresses located"}
              </div>
            </div>
          </div>
          <button
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-ink-secondary hover:bg-white/[0.08] hover:text-ink-primary transition-all active:scale-[0.98]"
          >
            Upload different file
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        role="button"
        tabIndex={0}
        className={cn(
          "group relative cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-300 px-6 py-12 text-center",
          dragging
            ? "border-accent bg-accent/[0.05] scale-[1.005]"
            : "border-white/10 bg-bg-card/40 hover:border-accent/40 hover:bg-bg-card/70"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".csv,text/csv"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <div
          className={cn(
            "mx-auto grid h-12 w-12 place-items-center rounded-xl border transition-all duration-300",
            dragging
              ? "bg-accent/15 border-accent/40 text-accent scale-110"
              : "bg-white/[0.04] border-white/[0.08] text-ink-secondary group-hover:bg-accent/10 group-hover:border-accent/20 group-hover:text-accent"
          )}
        >
          <UploadCloud className="h-6 w-6" />
        </div>
        <div className="mt-5 text-lg font-medium text-ink-primary">
          {dragging ? "Drop to upload" : "Drop your CSV here"}
        </div>
        <div className="mt-1.5 text-sm text-ink-muted">
          or click to browse • Supports <span className="font-mono text-ink-secondary">.csv</span>{" "}
          files
        </div>
      </div>

      {parseError && (
        <div className="flex items-start gap-2 rounded-lg border border-bad/20 bg-bad/[0.05] p-3 text-sm text-bad/90">
          <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
          <span>{parseError}</span>
        </div>
      )}

      <div className="flex flex-col items-center gap-3">
        <button
          onClick={onLoadSample}
          className="group inline-flex items-center gap-1.5 rounded-lg text-sm font-medium text-accent transition-all hover:text-accent-hover"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Try with sample data
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </button>
      </div>

      <div className="pt-2">
        <button
          onClick={() => setShowFormat((v) => !v)}
          className="group flex w-full items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-left text-sm text-ink-secondary transition-all hover:bg-white/[0.04] hover:border-white/[0.10]"
        >
          <span className="inline-flex items-center gap-2">
            <FileText className="h-3.5 w-3.5 text-ink-muted" />
            Expected CSV format
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-ink-muted transition-transform duration-200",
              showFormat && "rotate-180"
            )}
          />
        </button>
        {showFormat && (
          <div className="mt-2 overflow-hidden rounded-lg border border-white/[0.06] bg-bg-card/60 animate-fade-in">
            <div className="grid grid-cols-4 gap-px bg-white/[0.05] text-[11px]">
              {["name", "email", "phone", "address"].map((h) => (
                <div key={h} className="bg-bg-card px-3 py-2 text-ink-muted uppercase tracking-wider font-medium">
                  {h}
                  {h === "address" && <span className="text-accent ml-1">*</span>}
                </div>
              ))}
              {[
                ["Amelia Carter", "amelia@example.com", "(410) 555-0142", "10275 Little Patuxent Pkwy, Columbia, MD"],
                ["Marcus Reed", "marcus@example.com", "(443) 555-0119", "100 Light St, Baltimore, MD"],
              ].map((row, i) =>
                row.map((cell, j) => (
                  <div key={`${i}-${j}`} className="bg-bg-card px-3 py-2 text-ink-secondary truncate">
                    {cell}
                  </div>
                ))
              )}
            </div>
            <div className="px-3 py-2 text-[11px] text-ink-muted border-t border-white/[0.05]">
              <span className="text-accent">*</span> Address is the only required column. Flexible
              header matching — case insensitive.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function DotPulse() {
  return (
    <span className="inline-flex items-baseline gap-0.5 text-accent">
      <span className="inline-block h-1 w-1 rounded-full bg-current animate-pulse" style={{ animationDelay: "0ms" }} />
      <span className="inline-block h-1 w-1 rounded-full bg-current animate-pulse" style={{ animationDelay: "200ms" }} />
      <span className="inline-block h-1 w-1 rounded-full bg-current animate-pulse" style={{ animationDelay: "400ms" }} />
    </span>
  );
}
