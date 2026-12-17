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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- The landing page is a single route (`src/routes/index.tsx`) composed of section components in `src/components/handi/sections/`; shared pieces (buttons, reveal, tilt, device frame) live in `src/components/handi/ui.tsx`. Why: one page, one place per section.
- Scroll and entry animation use `motion/react`; WebGL uses plain `three`, imported dynamically inside `useEffect` (never statically). Why: SSR evaluates every static import.
- Every CTA goes through `CtaButton`/`useLeadDialog`, which opens the step-by-step demo form. Why: one lead path.
- Demo requests are validated by the shared zod schema in `src/lib/demo-request.ts`, stored server-side in `demo_requests` (no anon access) and followed by `notifyOwner`. Why: leads must never depend on the browser.
- Product screenshots are CDN assets (`src/assets/*.asset.json`), not repo binaries.
