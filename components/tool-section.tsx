"use client";

import dynamic from "next/dynamic";
import { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { CsvUpload } from "@/components/csv-upload";
import { TableView } from "@/components/table-view";
import { SegmentPanel } from "@/components/segment-panel";
import { StatsBar } from "@/components/stats-bar";
import { parseCsvFile } from "@/lib/csv-parser";
import { geocodeCustomers } from "@/lib/geocode";
import { buildSegments } from "@/lib/segments";
import { getSampleCustomersGeocoded } from "@/lib/sample-data";
import type { Customer, GeocodeStatus, Segment } from "@/lib/types";
import { Map, Table2 } from "lucide-react";
import { useReveal } from "@/lib/hooks/use-reveal";
import { cn } from "@/lib/utils";

const MapView = dynamic(() => import("@/components/map-view").then((m) => m.MapView), {
  ssr: false,
  loading: () => (
    <div className="h-[600px] w-full rounded-2xl border border-white/[0.06] bg-[#07070a] grid place-items-center">
      <div className="text-sm text-ink-muted">Loading map…</div>
    </div>
  ),
});

export const ToolSection = forwardRef<HTMLElement>(function ToolSection(_, ref) {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [status, setStatus] = useState<GeocodeStatus>({ phase: "idle" });
  const [parseError, setParseError] = useState<string | null>(null);
  const [activeSegmentId, setActiveSegmentId] = useState<string | null>(null);
  const [focusedBounds, setFocusedBounds] = useState<Segment["bounds"] | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const segments = useMemo(() => buildSegments(customers), [customers]);

  const visibleCustomers = useMemo(() => {
    if (!activeSegmentId) return customers;
    const seg = segments.find((s) => s.id === activeSegmentId);
    return seg ? seg.customers : customers;
  }, [activeSegmentId, customers, segments]);

  const geocodedCount = useMemo(() => customers.filter((c) => c.geocoded).length, [customers]);
  const failedCount = useMemo(
    () =>
      status.phase === "complete"
        ? status.failed
        : status.phase === "geocoding"
        ? status.failed
        : 0,
    [status]
  );

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setCustomers([]);
    setStatus({ phase: "idle" });
    setActiveSegmentId(null);
    setFocusedBounds(null);
    setParseError(null);
  }, []);

  const runGeocode = useCallback(async (initial: Customer[]) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setCustomers(initial);
    setStatus({ phase: "geocoding", done: 0, total: initial.length, failed: 0 });

    await geocodeCustomers(initial, {
      signal: controller.signal,
      onCustomer: (updated) => {
        setCustomers((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      },
      onProgress: (done, total, failed) => {
        setStatus({ phase: "geocoding", done, total, failed });
      },
    });

    if (!controller.signal.aborted) {
      setStatus((prev) =>
        prev.phase === "geocoding"
          ? { phase: "complete", total: prev.total, failed: prev.failed }
          : prev
      );
    }
  }, []);

  const handleFileSelected = useCallback(
    async (file: File) => {
      setParseError(null);
      try {
        const result = await parseCsvFile(file);
        if (result.customers.length === 0) {
          setParseError(
            "No usable rows found. Make sure your CSV has an 'address' column."
          );
          return;
        }
        await runGeocode(result.customers);
      } catch (err) {
        setParseError(err instanceof Error ? err.message : "Could not parse CSV.");
      }
    },
    [runGeocode]
  );

  const handleLoadSample = useCallback(() => {
    abortRef.current?.abort();
    setParseError(null);
    const sample = getSampleCustomersGeocoded();
    setCustomers(sample);
    setStatus({ phase: "complete", total: sample.length, failed: 0 });
  }, []);

  useEffect(() => () => abortRef.current?.abort(), []);

  const handleSegmentSelect = (segmentId: string | null) => {
    setActiveSegmentId(segmentId);
    if (!segmentId) {
      setFocusedBounds(null);
      return;
    }
    const seg = segments.find((s) => s.id === segmentId);
    if (seg) setFocusedBounds(seg.bounds);
  };

  const hasData = customers.length > 0;
  const { ref: headRef, visible: headVisible } = useReveal<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      id="tool"
      className="relative scroll-mt-20 border-t border-white/[0.05] bg-bg-deep"
    >
      <div className="container py-24 md:py-32">
        <div ref={headRef} className={cn("reveal", headVisible && "is-visible")}>
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">
              Try it now
            </div>
            <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-ink-primary">
              See where your customers are
            </h2>
            <p className="mt-4 text-base md:text-lg text-ink-secondary leading-relaxed">
              Upload a CSV file with an <span className="font-mono text-ink-primary">address</span>{" "}
              column. Names, emails, and phone numbers are optional but will be included in exports.
            </p>
          </div>
        </div>

        {!hasData && (
          <div className="mx-auto mt-12 max-w-xl">
            <CsvUpload
              onFileSelected={handleFileSelected}
              onLoadSample={handleLoadSample}
              status={status}
              loadedCount={customers.length}
              hasData={hasData}
              onReset={reset}
              parseError={parseError}
            />
          </div>
        )}

        {hasData && (
          <div className="mt-12 space-y-6">
            <CsvUpload
              onFileSelected={handleFileSelected}
              onLoadSample={handleLoadSample}
              status={status}
              loadedCount={customers.length}
              hasData={hasData}
              onReset={reset}
              parseError={parseError}
            />

            <StatsBar
              totalCustomers={customers.length}
              areasFound={segments.length}
              geocoded={geocodedCount}
              failed={failedCount}
            />

            <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
              <div>
                <SegmentPanel
                  segments={segments}
                  customers={customers}
                  activeSegmentId={activeSegmentId}
                  onSelect={handleSegmentSelect}
                />
              </div>
              <div>
                <Tabs defaultValue="map">
                  <div className="flex items-center justify-between gap-3">
                    <TabsList>
                      <TabsTrigger value="map">
                        <Map className="h-3.5 w-3.5 mr-1.5" />
                        Map
                      </TabsTrigger>
                      <TabsTrigger value="table">
                        <Table2 className="h-3.5 w-3.5 mr-1.5" />
                        Table
                      </TabsTrigger>
                    </TabsList>
                    {activeSegmentId && (
                      <div className="text-xs text-ink-muted hidden sm:block">
                        Filtered to{" "}
                        <span className="text-ink-secondary font-medium">
                          {segments.find((s) => s.id === activeSegmentId)?.label}
                        </span>
                      </div>
                    )}
                  </div>
                  <TabsContent value="map" className="mt-4">
                    <MapView
                      customers={customers}
                      activeSegmentId={activeSegmentId}
                      focusedBounds={focusedBounds}
                    />
                  </TabsContent>
                  <TabsContent value="table" className="mt-4">
                    <TableView customers={visibleCustomers} />
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
});
