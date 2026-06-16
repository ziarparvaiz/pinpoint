export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  lat: number | null;
  lng: number | null;
  city: string;
  state: string;
  geocoded: boolean;
}

export interface Segment {
  id: string;
  label: string;
  city: string;
  state: string;
  customers: Customer[];
  count: number;
  bounds: { north: number; south: number; east: number; west: number };
}

export type GeocodeStatus =
  | { phase: "idle" }
  | { phase: "geocoding"; done: number; total: number; failed: number }
  | { phase: "complete"; total: number; failed: number };
