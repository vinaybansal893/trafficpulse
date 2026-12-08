import { describe, expect, it } from "vitest";

import { CITIES, DEFAULT_CITY_ID, cityLabel, getRegion, projectToBounds } from "@/lib/regions";
import { SAMPLE_INCIDENTS } from "@/lib/sample-data";

describe("region catalogue", () => {
  it("takes the starting city from the entry marked as launch, not from a fixed name", () => {
    const launch = CITIES.find((city) => city.rollout === "launch");
    expect(DEFAULT_CITY_ID).toBe(launch?.id);
  });

  it("supports cities in more than one country", () => {
    const countries = new Set(CITIES.map((city) => getRegion(city.regionId)?.countryId));
    expect(countries.size).toBeGreaterThan(1);
  });

  it("labels a city with its state and country", () => {
    expect(cityLabel("sg-singapore")).toBe("Singapore, Central Region, Singapore");
  });

  it("places a point at the centre of a city's bounds in the middle of the map", () => {
    const bounds = { north: 10, south: 0, east: 20, west: 10 };
    expect(projectToBounds({ lat: 5, lng: 15 }, bounds)).toEqual({ x: 50, y: 50 });
    expect(projectToBounds({ lat: 10, lng: 10 }, bounds)).toEqual({ x: 0, y: 0 });
  });

  it("keeps every sample incident inside a city that exists in the catalogue", () => {
    for (const incident of SAMPLE_INCIDENTS) {
      expect(CITIES.some((city) => city.id === incident.cityId)).toBe(true);
    }
  });
});
