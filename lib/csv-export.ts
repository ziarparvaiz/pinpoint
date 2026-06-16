import Papa from "papaparse";
import type { Customer } from "./types";

export function customersToCsv(customers: Customer[]): string {
  const rows = customers.map((c) => ({
    name: c.name,
    email: c.email,
    phone: c.phone,
    address: c.address,
    city: c.city,
    state: c.state,
    latitude: c.lat ?? "",
    longitude: c.lng ?? "",
  }));
  return Papa.unparse(rows);
}

export function downloadCsv(filename: string, csv: string) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function exportCustomers(filename: string, customers: Customer[]) {
  downloadCsv(filename, customersToCsv(customers));
}
