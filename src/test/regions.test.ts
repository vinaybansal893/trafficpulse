import { describe, expect, it } from "vitest";

import { CITIES, DEFAULT_CITY_ID, ROAD_SEGMENTS, cityLabel, getCity, getRegion } from "@/lib/regions";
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

  it("attaches every road segment to a city in the catalogue", () => {
    for (const segment of ROAD_SEGMENTS) {
      expect(getCity(segment.cityId)).toBeDefined();
    }
  });

  it("gives every sample record a known city and coordinates inside that city", () => {
    for (const incident of SAMPLE_INCIDENTS) {
      const city = getCity(incident.cityId);
      expect(city).toBeDefined();
      if (!city) continue;
      expect(incident.lat).toBeGreaterThanOrEqual(city.bounds.south);
      expect(incident.lat).toBeLessThanOrEqual(city.bounds.north);
      expect(incident.lng).toBeGreaterThanOrEqual(city.bounds.west);
      expect(incident.lng).toBeLessThanOrEqual(city.bounds.east);
    }
  });
});
