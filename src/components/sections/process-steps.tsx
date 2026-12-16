import type { Dictionary } from "@/i18n/get-dictionary";
import { SectionHeading } from "./section-heading";
import { reveal } from "@/lib/reveal";

export function ProcessSteps({ dict }: { dict: Dictionary }) {
  const t = dict.process;
  return (
    <section aria-labelledby="process-title" className="border-y border-line bg-mist py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading id="process-title" eyebrow={t.eyebrow} title={t.title} />
        <ol className="mt-12 grid gap-px bg-line md:grid-cols-3">
          {t.steps.map((s, i) => (
            <li key={s.title} className="bg-mist p-0 md:px-8 md:first:pl-0 md:last:pr-0" {...reveal("up", i * 140)}>
              <div className="flex gap-5 py-6 md:block md:py-0">
                <span className="font-heading text-5xl leading-none font-bold text-orange">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl font-semibold md:mt-5">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
