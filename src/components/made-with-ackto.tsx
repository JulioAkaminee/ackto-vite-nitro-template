import { AcktoMark } from "@/components/ackto-mark";

/**
 * Footer credit.
 *
 * Pinned bottom-right so it stays out of the way of whatever the app grows
 * into, and muted so it reads as a signature rather than as a control. Not a
 * link: there is no public URL to point at, and a dead href is worse than no
 * href.
 */
export const MadeWithAckto = () => {
  return (
    <div className="fixed bottom-4 right-4 z-50">
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground shadow-sm">
        <AcktoMark className="h-3.5 w-3.5 rounded-[3px]" />
        Made with Ackto
      </span>
    </div>
  );
};
