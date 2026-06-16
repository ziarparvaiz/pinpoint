import Papa from "papaparse";
import type { Customer } from "./types";

const ADDRESS_KEYS = ["address", "full_address", "street_address", "street", "location"];
const NAME_KEYS = ["name", "full_name", "customer_name", "customer"];
const FIRST_NAME_KEYS = ["first_name", "firstname", "fname"];
const LAST_NAME_KEYS = ["last_name", "lastname", "lname", "surname"];
const EMAIL_KEYS = ["email", "email_address", "e-mail"];
const PHONE_KEYS = ["phone", "phone_number", "tel", "telephone", "mobile"];

function normalize(s: string) {
  return s.trim().toLowerCase().replace(/[\s-]+/g, "_");
}

function pickField(row: Record<string, string>, candidates: string[]): string {
  for (const key of Object.keys(row)) {
    const norm = normalize(key);
    if (candidates.includes(norm)) {
      const value = row[key];
      if (value && value.trim().length > 0) return value.trim();
    }
  }
  return "";
}

function genId(seed: number): string {
  return `customer_${seed}_${Math.random().toString(36).slice(2, 8)}`;
}

export interface ParseResult {
  customers: Customer[];
  skipped: number;
  totalRows: number;
}

export function parseCsvFile(file: File): Promise<ParseResult> {
  return new Promise((resolve, reject) => {
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        try {
          resolve(parseRows(result.data));
        } catch (err) {
          reject(err);
        }
      },
      error: (err) => reject(err),
    });
  });
}

export function parseCsvString(csv: string): ParseResult {
  const result = Papa.parse<Record<string, string>>(csv, {
    header: true,
    skipEmptyLines: true,
  });
  return parseRows(result.data);
}

function parseRows(rows: Record<string, string>[]): ParseResult {
  const customers: Customer[] = [];
  let skipped = 0;

  rows.forEach((row, i) => {
    const address = pickField(row, ADDRESS_KEYS);
    if (!address) {
      skipped += 1;
      return;
    }

    let name = pickField(row, NAME_KEYS);
    if (!name) {
      const first = pickField(row, FIRST_NAME_KEYS);
      const last = pickField(row, LAST_NAME_KEYS);
      name = [first, last].filter(Boolean).join(" ").trim();
    }

    customers.push({
      id: genId(i),
      name: name || "—",
      email: pickField(row, EMAIL_KEYS),
      phone: pickField(row, PHONE_KEYS),
      address,
      lat: null,
      lng: null,
      city: "",
      state: "",
      geocoded: false,
    });
  });

  return { customers, skipped, totalRows: rows.length };
}
