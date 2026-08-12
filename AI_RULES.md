# Tech Stack

- You are building a React application.
- Use TypeScript.
- Use React Router. KEEP the routes in src/App.tsx
- Always put source code in the src folder.
- Put pages into src/pages/
- Put components into src/components/
- The main page (default page) is src/pages/Index.tsx
- UPDATE the main page to include the new components. OTHERWISE, the user can NOT see any components!
- ALWAYS try to use the shadcn/ui library.
- Tailwind CSS: always use Tailwind CSS for styling components. Utilize Tailwind classes extensively for layout, spacing, colors, and other design aspects.

Available packages and libraries:

- The lucide-react package is installed for icons.
- You ALREADY have ALL the shadcn/ui components and their dependencies installed. So you don't need to install them again.
- You have ALL the necessary Radix UI components installed.
- Use prebuilt components from the shadcn/ui library after importing them. Note that these files shouldn't be edited, so make new components if you need to change them.

## Design System — Ackto

This project ships the Ackto palette. Keep it: it is what makes a generated app
look like it came from Ackto instead of from a default shadcn install.

- **Never write a hex value, and never use Tailwind's stock colour classes**
  (`bg-gray-100`, `text-slate-600`, `bg-white`, `text-black`). Every colour has
  a semantic token. Use `bg-background`, `text-foreground`,
  `text-muted-foreground`, `bg-card`, `bg-muted`, `bg-primary`,
  `text-primary-foreground`, `border-border`, `bg-destructive`.
- The tokens live in the CSS file that defines `--background` and friends. Light
  and dark are both defined, and dark also turns on automatically under
  `prefers-color-scheme: dark`. If you add a colour, add it there as an HSL
  triple (`--my-token: 215.4 69.5% 48.8%`) and wire it through
  `tailwind.config.ts` — do not inline it in a component.
- Brand colours: Sapphire Sky `#266DD3` is the primary accent (already
  `--primary`), Charcoal Blue `#344055` is ink, Thistle `#CFB3CD` is a soft
  accent and never a second primary button. `brand.*` classes
  (`bg-brand-sapphire`, `text-brand-thistle`) exist for when the brand appears
  AS the brand; use the semantic tokens for everything else.
- Charts: use `--chart-1` … `--chart-5` (classes `bg-chart-1` …). They are
  brand-derived and separate by lightness as well as hue.
- Radius comes from `--radius` (14px). Use `rounded-lg` / `rounded-md` /
  `rounded-sm`, not arbitrary pixel values.
- Motion: `ease-ackto-out` with `duration-fast` (110ms) / `duration` (180ms) /
  `duration-slow` (260ms). `animate-ackto-rise` is the house entrance — use it
  sparingly, on one coordinated group, and pair it with `motion-safe:`. Always
  let reduced-motion users out (`motion-reduce:transition-none`).
- Contrast is not optional: body text must clear 4.5:1 against its background,
  and borders on inputs and focus rings must clear 3:1. The tokens already do;
  keep it that way if you introduce a new pairing.
- Avoid gradient backgrounds, glassmorphism and decorative blur. The house style
  is calm and precise: flat brand surfaces, real hierarchy, restrained motion.

<!-- nitro:start -->

## Nitro Server Layer

This project has a Nitro server layer for backend API routes. A `nitro.config.ts` at the app root sets `serverDir: "./server"` — do not move or remove it.

### vite.config.ts

`vite.config.ts` already imports `nitro` from `"nitro/vite"` and registers `nitro()` as the LAST entry in the `plugins` array. Do not move it earlier — it must run after Vite's module-transform middleware, otherwise Nitro's SPA fallback intercepts Vite internal URLs (`/src/*.tsx`, `/@vite/client`, `/@react-refresh`, `/@fs/*`) and returns `index.html`, breaking the preview.

### API Route Conventions

- Write routes in `server/routes/api/` (NEVER top-level `/api/`).
- Dynamic routes: `[param].ts`. Method-specific: `hello.get.ts`, `hello.post.ts`.
- Runtime config: `useRuntimeConfig()` (env vars prefixed with `NITRO_`).

### Imports — read carefully

Imports come from two different sources:

- `defineHandler` and `useRuntimeConfig` are imported from **`"nitro"`**.
- **Every request/response helper comes from `"nitro/h3"`** — Nitro v3 re-exports h3 utilities through that subpath. Common ones: `readBody`, `readValidatedBody`, `getQuery`, `getRouterParam`, `getRouterParams`, `createError`, `sendError`, `setResponseStatus`, `getRequestHeaders`, `getRequestURL`, `setCookie`, `getCookie`, `deleteCookie`.

Worked example — `server/routes/api/todos.post.ts`:

```ts
import { defineHandler } from "nitro";
import { readBody, createError } from "nitro/h3";

export default defineHandler(async (event) => {
  const body = await readBody<{ title?: string }>(event);
  if (!body?.title) {
    throw createError({ statusCode: 400, statusMessage: "title is required" });
  }
  return { ok: true, title: body.title };
});
```

### Server-side packages

Any package used inside `server/` (database drivers like `@neondatabase/serverless`, auth SDKs, third-party API clients) must be in `package.json`. Add it before writing the first server file that imports it. NEVER import these from `src/` — code under `src/` ships to the browser, so importing server packages there leaks them and usually breaks the build.

### Common mistakes

- `import { readBody } from "nitro"` → wrong. h3 utilities are not exported from `"nitro"`. Use `"nitro/h3"`.
- `import { readBody } from "h3"` → wrong. Even though Nitro is built on h3, you import through `"nitro/h3"` (the version Nitro re-exports), not `"h3"` directly.
- `nitro()` placed before `react()` in `plugins` → wrong. Must be the LAST entry, otherwise the SPA fallback intercepts Vite internals.
- Omitting `nitro()` from `vite.config.ts` entirely → `/api/*` returns `index.html` instead of JSON.
- Importing server-only packages or referencing server-only env vars (`process.env.DATABASE_URL`, secrets) from `src/` → wrong. The Vite client bundle is public; this leaks them. Server code lives in `server/` only.

<!-- nitro:end -->
