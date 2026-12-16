/**
 * Continuous horizontal ticker. The list is rendered twice and the track moves by -50%,
 * so the loop is seamless. Pauses on hover; stops for reduced-motion users.
 */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap">
          <span className="px-7 font-heading text-lg font-semibold tracking-wide text-white sm:text-xl">{item}</span>
          <span aria-hidden className="size-2 rotate-45 bg-orange" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label={label} className="marquee overflow-hidden border-y border-navy-700 bg-navy py-4">
      <div className="marquee-track flex w-max animate-marquee">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
