import type { Customer, Segment } from "./types";

export function buildSegments(customers: Customer[]): Segment[] {
  const buckets = new Map<string, Customer[]>();
  for (const c of customers) {
    if (!c.geocoded || c.lat == null || c.lng == null) continue;
    const key = `${c.city}|${c.state}`;
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key)!.push(c);
  }

  const segments: Segment[] = [];
  for (const [key, list] of buckets) {
    const [city, state] = key.split("|");
    let north = -90,
      south = 90,
      east = -180,
      west = 180;
    for (const c of list) {
      if (c.lat == null || c.lng == null) continue;
      if (c.lat > north) north = c.lat;
      if (c.lat < south) south = c.lat;
      if (c.lng > east) east = c.lng;
      if (c.lng < west) west = c.lng;
    }

    segments.push({
      id: key.replace(/\s+/g, "_").toLowerCase(),
      label: `${city}, ${state}`,
      city,
      state,
      customers: list,
      count: list.length,
      bounds: { north, south, east, west },
    });
  }

  segments.sort((a, b) => b.count - a.count);
  return segments;
}
