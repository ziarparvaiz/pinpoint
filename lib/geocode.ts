import type { Customer } from "./types";

const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";
const REQUEST_DELAY_MS = 1100;

const cache = new Map<string, GeocodeHit | null>();

export interface GeocodeHit {
  lat: number;
  lng: number;
  city: string;
  state: string;
}

interface NominatimResult {
  lat: string;
  lon: string;
  display_name: string;
  address?: {
    city?: string;
    town?: string;
    village?: string;
    hamlet?: string;
    municipality?: string;
    county?: string;
    state?: string;
    region?: string;
    country?: string;
  };
}

function cacheKey(address: string) {
  return address.trim().toLowerCase().replace(/\s+/g, " ");
}

export async function geocodeAddress(address: string, signal?: AbortSignal): Promise<GeocodeHit | null> {
  const key = cacheKey(address);
  if (cache.has(key)) return cache.get(key) ?? null;

  const url = `${NOMINATIM_URL}?q=${encodeURIComponent(address)}&format=json&addressdetails=1&limit=1`;
  try {
    const res = await fetch(url, {
      headers: {
        "Accept": "application/json",
        // Nominatim policy requires identifying header. Browsers strip User-Agent
        // for fetch, but Referer is allowed and they accept Accept-Language.
        "Accept-Language": "en",
      },
      signal,
    });
    if (!res.ok) {
      cache.set(key, null);
      return null;
    }
    const data: NominatimResult[] = await res.json();
    if (!data.length) {
      cache.set(key, null);
      return null;
    }
    const top = data[0];
    const lat = parseFloat(top.lat);
    const lng = parseFloat(top.lon);
    if (Number.isNaN(lat) || Number.isNaN(lng)) {
      cache.set(key, null);
      return null;
    }
    const city =
      top.address?.city ||
      top.address?.town ||
      top.address?.village ||
      top.address?.hamlet ||
      top.address?.municipality ||
      top.address?.county ||
      "Unknown";
    const state = top.address?.state || top.address?.region || top.address?.country || "Unknown";
    const hit: GeocodeHit = { lat, lng, city, state };
    cache.set(key, hit);
    return hit;
  } catch {
    return null;
  }
}

export interface GeocodeOptions {
  onProgress?: (done: number, total: number, failed: number) => void;
  onCustomer?: (customer: Customer) => void;
  signal?: AbortSignal;
}

export async function geocodeCustomers(customers: Customer[], options: GeocodeOptions = {}): Promise<Customer[]> {
  const { onProgress, onCustomer, signal } = options;
  const updated: Customer[] = [];
  let done = 0;
  let failed = 0;

  for (const customer of customers) {
    if (signal?.aborted) break;

    const key = cacheKey(customer.address);
    const cached = cache.has(key);
    const hit = await geocodeAddress(customer.address, signal);

    let next: Customer;
    if (hit) {
      next = {
        ...customer,
        lat: hit.lat,
        lng: hit.lng,
        city: hit.city,
        state: hit.state,
        geocoded: true,
      };
    } else {
      next = { ...customer, geocoded: false };
      failed += 1;
    }

    updated.push(next);
    onCustomer?.(next);
    done += 1;
    onProgress?.(done, customers.length, failed);

    if (!cached && done < customers.length) {
      await new Promise((r) => setTimeout(r, REQUEST_DELAY_MS));
    }
  }

  return updated;
}
