// Update this page (the content is just a fallback if you fail to update the page)

import { AcktoMark } from "@/components/ackto-mark";
import { MadeWithAckto } from "@/components/made-with-ackto";

/**
 * What the project already has wired up. Shown so the first screen answers
 * "what am I working with" instead of only "hello".
 */
const STACK = [
  { name: "React 19", detail: "with React Router" },
  { name: "Nitro", detail: "API routes in server/routes/api" },
  { name: "Tailwind CSS", detail: "Ackto design tokens" },
  { name: "shadcn/ui", detail: "every component installed" },
];

const Index = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-16">
      <div className="w-full max-w-xl">
        <div
          className="flex items-center gap-3 motion-safe:animate-ackto-rise"
          style={{ animationDelay: "0ms" }}
        >
          <AcktoMark className="h-10 w-10 rounded-xl shadow-sm" />
          <span className="text-xs font-semibold uppercase tracking-label text-muted-foreground">
            Ackto
          </span>
        </div>

        <h1
          className="mt-8 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl motion-safe:animate-ackto-rise"
          style={{ animationDelay: "60ms" }}
        >
          Your app starts here
        </h1>

        <p
          className="mt-3 text-base leading-relaxed text-muted-foreground motion-safe:animate-ackto-rise"
          style={{ animationDelay: "120ms" }}
        >
          Describe what you want to build and Ackto writes it into this
          project — front end and API routes in the same codebase. This screen
          is only the placeholder until then.
        </p>

        {/*
         * gap-px over a border-coloured background draws hairline dividers
         * without a border on every cell — one line each, never doubled where
         * two cells meet.
         */}
        <dl
          className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 motion-safe:animate-ackto-rise"
          style={{ animationDelay: "180ms" }}
        >
          {STACK.map((item) => (
            <div key={item.name} className="bg-card px-4 py-3">
              <dt className="text-sm font-medium text-card-foreground">
                {item.name}
              </dt>
              <dd className="mt-0.5 text-xs text-muted-foreground">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>

        <p
          className="mt-6 text-xs text-muted-foreground motion-safe:animate-ackto-rise"
          style={{ animationDelay: "240ms" }}
        >
          Replace this screen by editing{" "}
          <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[0.7rem] text-foreground">
            src/pages/Index.tsx
          </code>
        </p>
      </div>

      <MadeWithAckto />
    </main>
  );
};

export default Index;
