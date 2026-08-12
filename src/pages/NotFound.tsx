import { useLocation } from "react-router-dom";
import { useEffect } from "react";

import { AcktoMark } from "@/components/ackto-mark";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-16">
      <div className="w-full max-w-md text-center">
        <AcktoMark className="mx-auto h-9 w-9 rounded-lg shadow-sm" />

        <p className="mt-8 text-xs font-semibold uppercase tracking-label text-muted-foreground">
          Error 404
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
          This page does not exist
        </h1>
        {/* Each line ends on the code chunk. A period straight after padded
            inline code reads as a stray dot floating off the pill. */}
        <p className="mt-3 break-all text-sm text-muted-foreground">
          Nothing is routed to{" "}
          <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[0.7rem] text-foreground">
            {location.pathname}
          </code>
        </p>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Routes are defined in{" "}
          <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[0.7rem] text-foreground">
            src/App.tsx
          </code>
        </p>

        {/* An anchor, not a Link: a full reload is the safer recovery from a
            route the router does not know about. */}
        <a
          href="/"
          className="mt-8 inline-flex h-10 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground shadow-sm transition-colors duration-fast ease-ackto-out hover:bg-brand-sapphire-hover motion-reduce:transition-none"
        >
          Back to home
        </a>
      </div>
    </main>
  );
};

export default NotFound;
