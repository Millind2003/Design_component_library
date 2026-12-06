# Tech Stack Analysis — Rachel Chen Portfolio

## Live Site Stack
- **Framework:** Next.js App Router (`www.rachelchen.tech`) with Vercel deployment, Supabase/API route `/api/notes` for visitor notes, Framer Motion (`popLayout`) transitions, custom pointer cursor overlay, and self-hosted `twkLausanne` `.otf` + `Libre Baskerville` + `DM Mono` WOFF2 web fonts.

## Clone Implementation Choices & Approximations
- **Namespace & Folder:** Placed under `src/components/sites/aesthetic-portfolio/rachel-chen/` and served at `/rachelchen` (`?page=work|fun|notes|about|openai|notion|figma`), with all CSS tokens namespaced as `--rc-*` / `.rc-root` in `src/app/globals.css`.
- **Interactive Simulations:**
  1. `/api/notes` submissions persist locally in React state for the session (seeded with 24 real approved notes inspected from `/api/notes`).
  2. `RacheLLM` responds locally with grounded answers covering OpenAI x Hardware, Notion Custom Agents, Figma Live Comments, Ramp, and contact details without requiring an external LLM key.
  3. Case studies implement 3 full flagship case study templates (`OpenAI x Hardware`, `Notion`, `Figma`) while cards like Cognition link externally (`devin.ai`), Ramp shows `Coming soon`, and other showcase cards link or open clean case previews.
