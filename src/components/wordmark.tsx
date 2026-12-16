/** Temporary brand wordmark (no official high-resolution logo supplied yet). */
export function Wordmark({ descriptor, tone = "dark" }: { descriptor?: string; tone?: "dark" | "light" }) {
  const text = tone === "dark" ? "text-navy" : "text-white";
  const sub = tone === "dark" ? "text-muted" : "text-white/65";
  return (
    <span className="flex items-center gap-3">
      <span
        aria-hidden
        className="grid size-11 shrink-0 place-items-center bg-orange font-heading text-[1.35rem] leading-none font-bold tracking-tight text-navy"
      >
        JB
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-heading text-[1.45rem] font-bold tracking-[0.08em] ${text}`} style={{ fontFamily: "var(--font-barlow)" }}>
          PLOUGH
        </span>
        {descriptor && <span className={`mt-1 text-[0.72rem] font-medium tracking-wide ${sub}`}>{descriptor}</span>}
      </span>
      <span className="sr-only">JB Plough</span>
    </span>
  );
}
