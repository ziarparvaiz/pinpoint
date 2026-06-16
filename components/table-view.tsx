"use client";

import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp, ChevronsUpDown, Search } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { colorForKey } from "@/components/segment-panel";
import type { Customer } from "@/lib/types";
import { cn } from "@/lib/utils";

type SortKey = "name" | "email" | "phone" | "address" | "city" | "state";
type SortDir = "asc" | "desc";

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
  { key: "address", label: "Address" },
  { key: "city", label: "City" },
  { key: "state", label: "State" },
];

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

interface TableViewProps {
  customers: Customer[];
}

export function TableView({ customers }: TableViewProps) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [pageSize, setPageSize] = useState(20);
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let rows = customers;
    if (q) {
      rows = rows.filter((c) =>
        [c.name, c.email, c.phone, c.address, c.city, c.state]
          .filter(Boolean)
          .some((v) => v.toLowerCase().includes(q))
      );
    }
    const sorted = [...rows].sort((a, b) => {
      const av = (a[sortKey] || "").toString().toLowerCase();
      const bv = (b[sortKey] || "").toString().toLowerCase();
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [customers, query, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages - 1);
  const pageRows = filtered.slice(safePage * pageSize, safePage * pageSize + pageSize);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-ink-muted" />
          <input
            placeholder="Search by name, email, city…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
            className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 pl-9 text-sm text-ink-primary placeholder:text-ink-muted transition-colors hover:bg-white/[0.06] focus:bg-white/[0.06] focus:border-accent/40"
          />
        </div>
        <div className="text-xs text-ink-muted">
          {filtered.length} of {customers.length} customers
        </div>
      </div>

      <div className="rounded-2xl border border-white/[0.06] bg-bg-card overflow-hidden">
        <Table>
          <TableHeader className="bg-bg-card">
            <TableRow className="hover:bg-transparent border-white/[0.06]">
              {COLUMNS.map((col) => {
                const isActive = sortKey === col.key;
                const Icon = isActive
                  ? sortDir === "asc"
                    ? ChevronUp
                    : ChevronDown
                  : ChevronsUpDown;
                return (
                  <TableHead key={col.key}>
                    <button
                      onClick={() => handleSort(col.key)}
                      className={cn(
                        "inline-flex items-center gap-1.5 transition-colors",
                        isActive ? "text-ink-primary" : "hover:text-ink-secondary"
                      )}
                    >
                      {col.label}
                      <Icon className="h-3 w-3" />
                    </button>
                  </TableHead>
                );
              })}
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageRows.length === 0 ? (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={COLUMNS.length} className="text-center py-12 text-ink-muted">
                  No customers match your search.
                </TableCell>
              </TableRow>
            ) : (
              pageRows.map((c) => {
                const color = colorForKey(`${c.city}|${c.state}`);
                return (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-1.5 w-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: color }}
                        />
                        <span>{c.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-ink-secondary">{c.email || "—"}</TableCell>
                    <TableCell className="text-ink-secondary tabular-nums">
                      {c.phone || "—"}
                    </TableCell>
                    <TableCell className="text-ink-secondary max-w-xs truncate" title={c.address}>
                      {c.address}
                    </TableCell>
                    <TableCell>{c.city || "—"}</TableCell>
                    <TableCell className="text-ink-secondary">{c.state || "—"}</TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-ink-muted">
          <span>Rows per page</span>
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(0);
            }}
            className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-xs text-ink-secondary hover:bg-white/[0.08] focus:border-accent/40"
          >
            {PAGE_SIZE_OPTIONS.map((n) => (
              <option key={n} value={n} className="bg-bg-card">
                {n}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-xs text-ink-muted">
            Page <span className="text-ink-secondary tabular-nums">{safePage + 1}</span> of{" "}
            <span className="text-ink-secondary tabular-nums">{totalPages}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              disabled={safePage === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-ink-secondary hover:bg-white/[0.08] hover:text-ink-primary transition-all disabled:opacity-40 disabled:pointer-events-none active:scale-[0.97]"
            >
              Previous
            </button>
            <button
              disabled={safePage >= totalPages - 1}
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-ink-secondary hover:bg-white/[0.08] hover:text-ink-primary transition-all disabled:opacity-40 disabled:pointer-events-none active:scale-[0.97]"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
