"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Map, {
  Marker,
  Popup,
  NavigationControl,
  type MapRef,
  type ViewStateChangeEvent,
} from "react-map-gl/maplibre";
import Supercluster, { type ClusterFeature, type PointFeature } from "supercluster";
import { Mail, Phone, Home, X, MapPin } from "lucide-react";
import type { Customer } from "@/lib/types";
import { colorForKey } from "@/components/segment-panel";
import "maplibre-gl/dist/maplibre-gl.css";

interface MapViewProps {
  customers: Customer[];
  activeSegmentId: string | null;
  focusedBounds: { north: number; south: number; east: number; west: number } | null;
}

interface PointProps {
  customerId: string;
  segmentKey: string;
}

const DARK_STYLE_URL =
  "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json";

export function MapView({ customers, activeSegmentId, focusedBounds }: MapViewProps) {
  const mapRef = useRef<MapRef | null>(null);
  const [selected, setSelected] = useState<Customer | null>(null);
  const [viewState, setViewState] = useState({
    longitude: -77.0,
    latitude: 39.0,
    zoom: 6,
  });
  const [bounds, setBounds] = useState<[number, number, number, number] | null>(null);
  const [mapZoom, setMapZoom] = useState(6);

  const geocoded = useMemo(
    () => customers.filter((c) => c.geocoded && c.lat != null && c.lng != null),
    [customers]
  );

  const points = useMemo<PointFeature<PointProps>[]>(
    () =>
      geocoded.map((c) => ({
        type: "Feature",
        properties: {
          customerId: c.id,
          segmentKey: `${c.city}|${c.state}`,
        },
        geometry: {
          type: "Point",
          coordinates: [c.lng as number, c.lat as number],
        },
      })),
    [geocoded]
  );

  const cluster = useMemo(() => {
    const sc = new Supercluster<PointProps>({
      radius: 60,
      maxZoom: 16,
    });
    sc.load(points);
    return sc;
  }, [points]);

  const clusters = useMemo(() => {
    if (!bounds) return [] as Array<ClusterFeature<PointProps> | PointFeature<PointProps>>;
    return cluster.getClusters(bounds, Math.round(mapZoom));
  }, [cluster, bounds, mapZoom]);

  const activeSegmentKey = useMemo(() => {
    if (!activeSegmentId) return null;
    const match = geocoded.find(
      (c) => `${c.city}_${c.state}`.replace(/\s+/g, "_").toLowerCase() === activeSegmentId
    );
    return match ? `${match.city}|${match.state}` : null;
  }, [activeSegmentId, geocoded]);

  // Fit bounds when data first arrives
  const fitTokenRef = useRef<string>("");
  useEffect(() => {
    if (!mapRef.current || geocoded.length === 0) return;
    const token = `all:${geocoded.length}`;
    if (fitTokenRef.current === token) return;
    fitTokenRef.current = token;

    let n = -90, s = 90, e = -180, w = 180;
    for (const c of geocoded) {
      if (c.lat == null || c.lng == null) continue;
      if (c.lat > n) n = c.lat;
      if (c.lat < s) s = c.lat;
      if (c.lng > e) e = c.lng;
      if (c.lng < w) w = c.lng;
    }
    if (geocoded.length === 1) {
      mapRef.current.flyTo({ center: [w, s], zoom: 12, duration: 800 });
    } else {
      mapRef.current.fitBounds(
        [
          [w, s],
          [e, n],
        ],
        { padding: 80, duration: 900, maxZoom: 12 }
      );
    }
  }, [geocoded]);

  // Fly to focused segment bounds
  useEffect(() => {
    if (!mapRef.current || !focusedBounds) return;
    mapRef.current.fitBounds(
      [
        [focusedBounds.west, focusedBounds.south],
        [focusedBounds.east, focusedBounds.north],
      ],
      { padding: 120, duration: 900, maxZoom: 14 }
    );
  }, [focusedBounds]);

  const onMoveEnd = (e: ViewStateChangeEvent) => {
    const map = mapRef.current?.getMap();
    if (!map) return;
    const b = map.getBounds();
    setBounds([b.getWest(), b.getSouth(), b.getEast(), b.getNorth()]);
    setMapZoom(e.viewState.zoom);
  };

  return (
    <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden rounded-2xl border border-white/[0.06] bg-[#07070a]">
      <Map
        ref={mapRef}
        mapStyle={DARK_STYLE_URL}
        {...viewState}
        onMove={(e) => setViewState(e.viewState)}
        onLoad={(e) => {
          const b = e.target.getBounds();
          setBounds([b.getWest(), b.getSouth(), b.getEast(), b.getNorth()]);
          setMapZoom(e.target.getZoom());
        }}
        onMoveEnd={onMoveEnd}
        attributionControl={true}
        style={{ width: "100%", height: "100%" }}
      >
        <NavigationControl position="top-right" showCompass={false} />

        {clusters.map((feature) => {
          const [lng, lat] = feature.geometry.coordinates;
          const isCluster = (feature.properties as { cluster?: boolean }).cluster;

          if (isCluster) {
            const props = feature.properties as unknown as {
              cluster: true;
              cluster_id: number;
              point_count: number;
              point_count_abbreviated: number;
            };
            const size =
              props.point_count >= 50 ? 56 : props.point_count >= 20 ? 48 : props.point_count >= 5 ? 42 : 36;
            return (
              <Marker
                key={`cluster-${props.cluster_id}`}
                longitude={lng}
                latitude={lat}
                anchor="center"
                onClick={(e) => {
                  e.originalEvent.stopPropagation();
                  const expansionZoom = Math.min(cluster.getClusterExpansionZoom(props.cluster_id), 18);
                  mapRef.current?.flyTo({ center: [lng, lat], zoom: expansionZoom, duration: 700 });
                }}
              >
                <button
                  className="relative grid place-items-center rounded-full font-semibold text-white bg-accent ring-4 ring-accent/20 shadow-[0_0_24px_rgba(217,119,87,0.45)] transition-all duration-200 hover:scale-110 active:scale-95"
                  style={{ width: size, height: size, fontSize: size > 44 ? 14 : 12 }}
                  aria-label={`Cluster of ${props.point_count} customers`}
                >
                  {props.point_count_abbreviated}
                </button>
              </Marker>
            );
          }

          const point = feature as PointFeature<PointProps>;
          const c = geocoded.find((x) => x.id === point.properties.customerId);
          if (!c) return null;
          const dimmed = activeSegmentKey !== null && point.properties.segmentKey !== activeSegmentKey;
          const highlighted = activeSegmentKey !== null && point.properties.segmentKey === activeSegmentKey;
          const color = colorForKey(point.properties.segmentKey);
          return (
            <Marker
              key={c.id}
              longitude={lng}
              latitude={lat}
              anchor="bottom"
              onClick={(e) => {
                e.originalEvent.stopPropagation();
                setSelected(c);
              }}
            >
              <PinIcon dimmed={dimmed} highlighted={highlighted} color={color} />
            </Marker>
          );
        })}

        {selected && selected.lat != null && selected.lng != null && (
          <Popup
            longitude={selected.lng}
            latitude={selected.lat}
            anchor="bottom"
            offset={22}
            closeButton={false}
            closeOnClick={false}
            onClose={() => setSelected(null)}
            className="pinpoint-popup"
          >
            <CustomerPopup customer={selected} onClose={() => setSelected(null)} />
          </Popup>
        )}
      </Map>

      {geocoded.length === 0 && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center bg-bg-deep/85 backdrop-blur-sm">
          <div className="text-center">
            <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-xl bg-white/[0.04] border border-white/[0.08] text-ink-secondary">
              <MapPin className="h-5 w-5" />
            </div>
            <p className="text-sm text-ink-secondary">Waiting for geocoded customers…</p>
          </div>
        </div>
      )}
    </div>
  );
}

function PinIcon({
  dimmed,
  highlighted,
  color,
}: {
  dimmed: boolean;
  highlighted: boolean;
  color: string;
}) {
  return (
    <div
      className="relative -translate-y-1 animate-pin-drop transition-all duration-300"
      style={{ opacity: dimmed ? 0.18 : 1 }}
    >
      {highlighted && (
        <span
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[60%] block h-4 w-4 rounded-full animate-pulse-ring"
          style={{ background: color, opacity: 0.45 }}
        />
      )}
      <svg width="20" height="26" viewBox="0 0 20 26" fill="none" className="relative">
        <path
          d="M10 0C4.477 0 0 4.477 0 10c0 7 10 16 10 16s10-9 10-16C20 4.477 15.523 0 10 0z"
          fill={color}
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="1"
        />
        <circle cx="10" cy="10" r="3" fill="#09090b" />
      </svg>
    </div>
  );
}

function CustomerPopup({ customer, onClose }: { customer: Customer; onClose: () => void }) {
  return (
    <div className="relative w-64 rounded-xl border border-white/10 bg-bg-elevated/95 backdrop-blur-md p-4 shadow-2xl text-ink-primary">
      <button
        onClick={onClose}
        className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-md text-ink-muted hover:bg-white/[0.06] hover:text-ink-primary transition-all"
        aria-label="Close"
      >
        <X className="h-3.5 w-3.5" />
      </button>
      <div className="text-sm font-semibold pr-6 truncate">{customer.name || "Unnamed"}</div>
      {customer.city && (
        <div className="text-xs text-ink-muted mt-0.5">
          {customer.city}, {customer.state}
        </div>
      )}
      <div className="mt-3 space-y-2 text-xs">
        {customer.email && (
          <div className="flex items-center gap-2 text-ink-secondary">
            <Mail className="h-3 w-3 text-ink-muted flex-shrink-0" />
            <span className="truncate">{customer.email}</span>
          </div>
        )}
        {customer.phone && (
          <div className="flex items-center gap-2 text-ink-secondary">
            <Phone className="h-3 w-3 text-ink-muted flex-shrink-0" />
            <span>{customer.phone}</span>
          </div>
        )}
        <div className="flex items-start gap-2 text-ink-secondary">
          <Home className="h-3 w-3 text-ink-muted flex-shrink-0 mt-0.5" />
          <span>{customer.address}</span>
        </div>
      </div>
    </div>
  );
}
