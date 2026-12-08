/**
 * Region catalogue: country -> state -> city.
 *
 * This is the ONLY place a country, state, city or road segment is named. Screens read from this list, so adding a
 * city, state or country is a data change, never a code change. When the database is
 * connected this list is replaced by rows from the regions tables (PostGIS boundaries).
 */

export interface Country {
  id: string;
  name: string;
}

export interface Region {
  id: string;
  name: string;
  countryId: string;
}

export interface GeoBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

export interface City {
  id: string;
  name: string;
  regionId: string;
  bounds: GeoBounds;
  /** "launch" = first rollout city. "example" = placeholder showing multi-city support. */
  rollout: "launch" | "example";
}

export const COUNTRIES: Country[] = [
  { id: "in", name: "India" },
  { id: "sg", name: "Singapore" },
];

export const REGIONS: Region[] = [
  { id: "in-rj", name: "Rajasthan", countryId: "in" },
  { id: "in-mh", name: "Maharashtra", countryId: "in" },
  { id: "sg-central", name: "Central Region", countryId: "sg" },
];

export const CITIES: City[] = [
  {
    id: "in-rj-jaipur",
    name: "Jaipur",
    regionId: "in-rj",
    bounds: { north: 27.02, south: 26.78, east: 75.92, west: 75.68 },
    rollout: "launch",
  },
  {
    id: "in-mh-pune",
    name: "Pune",
    regionId: "in-mh",
    bounds: { north: 18.63, south: 18.43, east: 73.97, west: 73.75 },
    rollout: "example",
  },
  {
    id: "sg-singapore",
    name: "Singapore",
    regionId: "sg-central",
    bounds: { north: 1.47, south: 1.23, east: 104.02, west: 103.62 },
    rollout: "example",
  },
];

/**
 * A named stretch of road inside a city. Traffic records and future predictions attach to
 * these. In the database each one also stores its line on the map (PostGIS).
 */
export interface RoadSegment {
  id: string;
  cityId: string;
  name: string;
}

export const ROAD_SEGMENTS: RoadSegment[] = [
  { id: "in-rj-jaipur-tonk-road", cityId: "in-rj-jaipur", name: "Tonk Road" },
  { id: "in-rj-jaipur-mi-road", cityId: "in-rj-jaipur", name: "MI Road" },
  { id: "in-rj-jaipur-ajmer-road", cityId: "in-rj-jaipur", name: "Ajmer Road" },
  { id: "in-rj-jaipur-jln-marg", cityId: "in-rj-jaipur", name: "JLN Marg" },
  { id: "in-rj-jaipur-sikar-road", cityId: "in-rj-jaipur", name: "Sikar Road" },
  { id: "in-rj-jaipur-delhi-road", cityId: "in-rj-jaipur", name: "Delhi Road" },
];

export function roadSegmentsOf(cityId: string): RoadSegment[] {
  return ROAD_SEGMENTS.filter((segment) => segment.cityId === cityId);
}

export function getRoadSegment(segmentId: string): RoadSegment | undefined {
  return ROAD_SEGMENTS.find((segment) => segment.id === segmentId);
}

/** The city shown first: whichever entry is marked as the launch city. */
export const DEFAULT_CITY_ID: string =
  CITIES.find((city) => city.rollout === "launch")?.id ?? CITIES[0]?.id ?? "";

export function getCity(cityId: string): City | undefined {
  return CITIES.find((city) => city.id === cityId);
}

export function getRegion(regionId: string): Region | undefined {
  return REGIONS.find((region) => region.id === regionId);
}

export function getCountry(countryId: string): Country | undefined {
  return COUNTRIES.find((country) => country.id === countryId);
}

export function regionsOf(countryId: string): Region[] {
  return REGIONS.filter((region) => region.countryId === countryId);
}

export function citiesOf(regionId: string): City[] {
  return CITIES.filter((city) => city.regionId === regionId);
}

/** "Jaipur, Rajasthan, India" style label built from the catalogue. */
export function cityLabel(cityId: string): string {
  const city = getCity(cityId);
  if (!city) return "Unknown city";
  const region = getRegion(city.regionId);
  const country = region ? getCountry(region.countryId) : undefined;
  return [city.name, region?.name, country?.name].filter(Boolean).join(", ");
}

/** Converts a latitude/longitude into a position (0-100%) inside a city's bounds. */
export function projectToBounds(
  point: { lat: number; lng: number },
  bounds: GeoBounds,
): { x: number; y: number } {
  const clamp = (value: number) => Math.min(100, Math.max(0, value));
  return {
    x: clamp(((point.lng - bounds.west) / (bounds.east - bounds.west)) * 100),
    y: clamp(((bounds.north - point.lat) / (bounds.north - bounds.south)) * 100),
  };
}
