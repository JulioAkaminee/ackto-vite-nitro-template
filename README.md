# Ackto Fullstack Vite + Nitro Template

A full-stack starting point for apps built with Ackto: the React template plus a
**Nitro** server layer, so the app can hold server-only code — a database URL,
auth secrets, third-party API keys — that must never reach the browser bundle.

> **Experimental.** Nitro 3 has no stable release yet; `nitro` is pinned to an
> exact beta (`3.0.260610-beta`) because `^3.0.0` does not match a prerelease.

## Stack

- **Vite 8** + **React 19** + TypeScript, Tailwind 3, shadcn/ui (49 components)
- **Nitro 3** serving `/api/*` from `server/routes/api/`

## Layout

```
src/            the browser bundle — everything here is public
server/
  routes/api/   API routes; hello.get.ts is a worked example
nitro.config.ts serverDir: "./server"
vite.config.ts  nitro() is the LAST plugin — see below
```

## The plugin order matters

`nitro()` must stay last in the `plugins` array. It installs an SPA fallback,
and ahead of Vite's module-transform middleware that fallback swallows
`/src/*.tsx`, `/@vite/client` and `/@react-refresh`, answering `index.html` for
all of them and breaking the preview.

## Routes

```ts
// server/routes/api/todos.post.ts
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

`defineHandler` and `useRuntimeConfig` come from `"nitro"`. Every request and
response helper — `readBody`, `getQuery`, `getRouterParam`, `createError`,
`setCookie` — comes from **`"nitro/h3"`**, not from `"h3"` directly.

File naming: `[param].ts` for dynamic segments, `hello.get.ts` / `hello.post.ts`
to bind a method.

## Server-side packages

Anything imported under `server/` (database drivers, auth SDKs, API clients)
belongs in `package.json` and must **never** be imported from `src/`. Code under
`src/` ships to the browser, so importing a server package there leaks it and
usually breaks the build.

## Running it

```bash
pnpm install
pnpm dev        # http://localhost:8080, /api/hello included
```

## Notes

`AI_RULES.md` carries the same conventions between `<!-- nitro:start -->` and
`<!-- nitro:end -->`. Those markers are what Ackto's Nitro setup looks for, so
it treats this template as already configured instead of patching it again.
