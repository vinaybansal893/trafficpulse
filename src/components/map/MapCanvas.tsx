import type { LayerGroup, Map as LeafletMap } from "leaflet";
import { useEffect, useRef, useState, type ReactNode } from "react";

import type { GeoBounds } from "@/lib/regions";
import { cn } from "@/lib/utils";

type LeafletModule = typeof import("leaflet");

export interface MapMarker {
  id: string;
  lat: number;
  lng: number;
  label: string;
  /** Fill colour class for an official (verified) record. */
  dotClass: string;
  /** Border colour class for an unverified record, drawn as a hollow ring. */
  outlineClass: string;
  hollow: boolean;
  active: boolean;
}

export interface MapPoint {
  lat: number;
  lng: number;
}

const TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

function markerHtml(marker: MapMarker): string {
  const base = marker.hollow
    ? `block size-3.5 rounded-full border-[3px] bg-paper ring-1 ring-background ${marker.outlineClass}`
    : `block size-3.5 rounded-full shadow-md ring-2 ring-background ${marker.dotClass}`;
  const active = marker.active ? " scale-150" : "";
  return `<span class="flex size-7 items-center justify-center"><span class="${base}${active}"></span></span>`;
}

const PIN_HTML =
  '<span class="flex size-8 items-center justify-center"><span class="block size-5 rounded-full border-4 border-primary bg-paper shadow-lg"></span></span>';

/**
 * The one real street map in the app (OpenStreetMap tiles, drawn with Leaflet).
 * The map library only works in a browser, so it is loaded after the page appears.
 * Live traffic layers and predictions will be added here as extra layers.
 */
export function MapCanvas({
  bounds,
  markers,
  onMarkerSelect,
  pin = null,
  onPick,
  interactive = true,
  className,
  children,
}: {
  bounds: GeoBounds;
  markers: MapMarker[];
  onMarkerSelect?: (id: string) => void;
  /** A single chosen point, used when picking a report location. */
  pin?: MapPoint | null;
  /** When set, clicking the map reports the clicked point. */
  onPick?: (point: MapPoint) => void;
  /** false = a still picture of the map: no dragging, zooming or scroll capture. */
  interactive?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const element = useRef<HTMLDivElement>(null);
  const [ctx, setCtx] = useState<{ L: LeafletModule; map: LeafletMap; layer: LayerGroup } | null>(null);
  const selectRef = useRef(onMarkerSelect);
  const pickRef = useRef(onPick);
  selectRef.current = onMarkerSelect;
  pickRef.current = onPick;

  useEffect(() => {
    let cancelled = false;
    let created: LeafletMap | null = null;
    void import("leaflet").then((mod) => {
      if (cancelled || !element.current) return;
      const L = ("default" in mod && mod.default ? mod.default : mod) as LeafletModule;
      const map = L.map(element.current, {
        zoomControl: false,
        dragging: interactive,
        scrollWheelZoom: interactive,
        doubleClickZoom: interactive,
        touchZoom: interactive,
        boxZoom: interactive,
        keyboard: interactive,
      });
      if (interactive) L.control.zoom({ position: "topright" }).addTo(map);
      L.tileLayer(TILE_URL, { attribution: ATTRIBUTION, maxZoom: 19 }).addTo(map);
      map.on("click", (event) => pickRef.current?.({ lat: event.latlng.lat, lng: event.latlng.lng }));
      created = map;
      setCtx({ L, map, layer: L.layerGroup().addTo(map) });
    });
    return () => {
      cancelled = true;
      created?.remove();
      setCtx(null);
    };
  }, [interactive]);

  const { north, south, east, west } = bounds;
  useEffect(() => {
    ctx?.map.fitBounds([
      [south, west],
      [north, east],
    ]);
  }, [ctx, north, south, east, west]);

  useEffect(() => {
    if (!ctx) return;
    const { L, layer } = ctx;
    layer.clearLayers();
    for (const marker of markers) {
      L.marker([marker.lat, marker.lng], {
        icon: L.divIcon({ className: "", html: markerHtml(marker), iconSize: [28, 28], iconAnchor: [14, 14] }),
        title: marker.label,
        alt: marker.label,
        keyboard: true,
        zIndexOffset: marker.active ? 1000 : 0,
      })
        .on("click", () => selectRef.current?.(marker.id))
        .addTo(layer);
    }
  }, [ctx, markers]);

  const pinLat = pin?.lat;
  const pinLng = pin?.lng;
  useEffect(() => {
    if (!ctx || pinLat === undefined || pinLng === undefined) return;
    const { L, map } = ctx;
    const chosen = L.marker([pinLat, pinLng], {
      icon: L.divIcon({ className: "", html: PIN_HTML, iconSize: [32, 32], iconAnchor: [16, 16] }),
      alt: "Chosen location",
      interactive: false,
      zIndexOffset: 2000,
    }).addTo(map);
    if (!map.getBounds().contains([pinLat, pinLng])) map.setView([pinLat, pinLng], Math.max(map.getZoom(), 15));
    return () => {
      chosen.remove();
    };
  }, [ctx, pinLat, pinLng]);

  return (
    <div
      className={cn(
        "relative isolate aspect-[4/3] overflow-hidden rounded-xl border border-border bg-secondary sm:aspect-[16/10]",
        className,
      )}
    >
      <div className="absolute inset-0">
        <div
          ref={element}
          className={cn("size-full", onPick ? "cursor-crosshair" : "")}
          role="application"
          aria-label="Street map"
        />
      </div>
      {children}
    </div>
  );
}
