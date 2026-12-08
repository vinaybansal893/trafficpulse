import { SeverityBadge, StatusBadge } from "@/components/common/badges";
import { getCity } from "@/lib/regions";
import { INCIDENT_TYPES, SOURCE, type Incident } from "@/lib/traffic";

/** Reusable incident list used by all three dashboards. */
export function IncidentTable({ incidents, showCity = false }: { incidents: Incident[]; showCity?: boolean }) {
  if (incidents.length === 0) {
    return <p className="text-sm text-muted-foreground">Nothing to show for this view.</p>;
  }
  return (
    <div className="-mx-5 overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="text-xs tracking-wide text-muted-foreground uppercase">
          <tr>
            <th className="px-5 py-2 font-medium">Ref</th>
            <th className="px-3 py-2 font-medium">Report</th>
            <th className="px-3 py-2 font-medium">Type</th>
            {showCity ? <th className="px-3 py-2 font-medium">City</th> : null}
            <th className="px-3 py-2 font-medium">Severity</th>
            <th className="px-3 py-2 font-medium">Source</th>
            <th className="px-5 py-2 font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {incidents.map((incident) => (
            <tr key={incident.id}>
              <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{incident.id}</td>
              <td className="px-3 py-3">
                <p className="font-medium text-foreground">{incident.title}</p>
                <p className="text-xs text-muted-foreground">{incident.location}</p>
              </td>
              <td className="px-3 py-3 text-muted-foreground">{INCIDENT_TYPES[incident.type].label}</td>
              {showCity ? (
                <td className="px-3 py-3 text-muted-foreground">{getCity(incident.cityId)?.name ?? "—"}</td>
              ) : null}
              <td className="px-3 py-3">
                <SeverityBadge severity={incident.severity} />
              </td>
              <td className="px-3 py-3 text-muted-foreground">{SOURCE[incident.source].label}</td>
              <td className="px-5 py-3">
                <StatusBadge status={incident.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
