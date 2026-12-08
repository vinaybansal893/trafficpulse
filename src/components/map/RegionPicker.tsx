import { fieldClass } from "@/components/common/Field";
import { COUNTRIES, citiesOf, getCity, getRegion, regionsOf } from "@/lib/regions";

/**
 * Country -> state -> city selector. Options come from the region catalogue,
 * so new places appear here automatically.
 */
export function RegionPicker({ cityId, onChange }: { cityId: string; onChange: (cityId: string) => void }) {
  const city = getCity(cityId);
  const region = city ? getRegion(city.regionId) : undefined;
  const countryId = region?.countryId ?? "";
  const regions = regionsOf(countryId);
  const cities = region ? citiesOf(region.id) : [];

  const firstCityOfRegion = (regionId: string) => citiesOf(regionId)[0]?.id;
  const firstCityOfCountry = (id: string) => {
    for (const candidate of regionsOf(id)) {
      const first = firstCityOfRegion(candidate.id);
      if (first) return first;
    }
    return undefined;
  };

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <label className="space-y-1">
        <span className="text-xs text-muted-foreground">Country</span>
        <select
          className={fieldClass}
          value={countryId}
          onChange={(event) => {
            const next = firstCityOfCountry(event.target.value);
            if (next) onChange(next);
          }}
        >
          {COUNTRIES.map((country) => (
            <option key={country.id} value={country.id}>
              {country.name}
            </option>
          ))}
        </select>
      </label>
      <label className="space-y-1">
        <span className="text-xs text-muted-foreground">State / region</span>
        <select
          className={fieldClass}
          value={region?.id ?? ""}
          onChange={(event) => {
            const next = firstCityOfRegion(event.target.value);
            if (next) onChange(next);
          }}
        >
          {regions.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>
      <label className="space-y-1">
        <span className="text-xs text-muted-foreground">City</span>
        <select className={fieldClass} value={cityId} onChange={(event) => onChange(event.target.value)}>
          {cities.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
