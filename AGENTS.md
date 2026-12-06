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

## Scenario architecture
- Keep narrative and path feedback in `src/lib/scenario.json` and navigation in the pure `scenarioReducer`; this gives documentation, UI, and exhaustive path tests a shared source of truth.
- Keep client-verification questions in development documentation, not learner screens; provisional policy caveats remain visible to learners to prevent unsupported procedural claims.
- Derive character portraits from scenario state in a separate presentation mapping and reference CDN asset pointers; images must not alter narrative data or navigation.

- Store third-decision context and three-choice combined conclusions in scenario JSON, keyed by all retained decisions; this prevents the final choice from erasing earlier path feedback.
- Print the completed debrief directly with a scoped print stylesheet and browser print dialog; this keeps exported decisions and conclusions identical to the learner's current path without duplicating narrative data.
