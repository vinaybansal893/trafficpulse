<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules (TrafficPulse)

- Places live only in `src/lib/regions.ts` (country -> region -> city, with bounds). Never name a city in components or logic; read `DEFAULT_CITY_ID` and the helpers. Why: the product must work for any city or country.
- Illustrative data lives only in `src/lib/sample-data.ts`, and every screen rendering it shows `SampleDataBadge` (or `Panel sample`). Why: sample and real data must never be confused.
- Headline numbers without a real source render as a dash via `StatCard`/`NotConnected`. Why: no invented statistics or predictions.
- Role menus come from `ROLE_NAV` in `src/lib/navigation.ts`; a new dashboard page is one entry there plus one route file under the role's layout route. Why: role-based navigation stays in one place.
- Dashboard pages are built from `src/components/dashboard/*` blocks and `src/components/map/*`; shared vocabulary (severity, status, incident types) is in `src/lib/traffic.ts`. Why: modular, reusable frontend.
- Map markers are positioned from lat/lng with `projectToBounds`; keep `TrafficMap` the single map surface so a real map library and live layers can replace its background later. Why: prepared for PostGIS and live feeds.
- Severity colours are the `severity-*` tokens only; light landing sections use the `paper-*` tokens. Why: one design system in `src/styles.css`.
