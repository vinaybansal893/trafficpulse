import { LocateFixed } from "lucide-react";
import { useState } from "react";

import { MapCanvas, type MapMarker } from "@/components/map/MapCanvas";
import { Button } from "@/components/ui/button";
import { getCity } from "@/lib/regions";

export interface PickedLocation {
  lat: number;
  lng: number;
  /** "device" = from the phone or computer, with permission. "manual" = pin placed by hand. */
  source: "device" | "manual";
}

const NO_MARKERS: MapMarker[] = [];

/**
 * Chooses where a report happened. Coordinates are only ever taken in two ways:
 * the person taps the map, or they press the button and allow the location prompt.
 */
export function LocationPicker({
  cityId,
  value,
  onChange,
}: {
  cityId: string;
  value: PickedLocation | null;
  onChange: (value: PickedLocation | null) => void;
}) {
  const [message, setMessage] = useState<string | null>(null);
  const [locating, setLocating] = useState(false);
  const city = getCity(cityId);

  const useDevice = () => {
    if (!("geolocation" in navigator)) {
      setMessage("This device cannot share its location. Tap the map to place the pin instead.");
      return;
    }
    setLocating(true);
    setMessage(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocating(false);
        onChange({ lat: position.coords.latitude, lng: position.coords.longitude, source: "device" });
      },
      () => {
        setLocating(false);
        setMessage("Location was not shared. Tap the map to place the pin instead.");
      },
      { enableHighAccuracy: true, timeout: 10_000 },
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="secondary" size="sm" onClick={useDevice} disabled={locating}>
          <LocateFixed className="size-4" aria-hidden="true" />
          {locating ? "Finding you…" : "Use my current location"}
        </Button>
        {value ? (
          <Button type="button" variant="ghost" size="sm" onClick={() => onChange(null)}>
            Clear pin
          </Button>
        ) : null}
      </div>
      {city ? (
        <MapCanvas
          bounds={city.bounds}
          markers={NO_MARKERS}
          pin={value}
          onPick={(point) => {
            setMessage(null);
            onChange({ ...point, source: "manual" });
          }}
        />
      ) : null}
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {value ? (
          <>
            Pin at{" "}
            <span className="font-mono text-foreground" data-testid="picked-coordinates">
              {value.lat.toFixed(5)}, {value.lng.toFixed(5)}
            </span>{" "}
            · {value.source === "device" ? "from your device" : "placed by hand"}
          </>
        ) : (
          "No location yet. Tap the map to place a pin, or use your current location. Your location is never read without one of these."
        )}
      </p>
      {message ? (
        <p role="alert" className="text-sm text-severity-heavy">
          {message}
        </p>
      ) : null}
    </div>
  );
}
