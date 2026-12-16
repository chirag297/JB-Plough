import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo";

const LAST_UPDATED = "2026-12-16";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy-policy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata({ lang, path: "/privacy-policy", title: d.meta.privacyTitle, description: d.meta.privacyDescription });
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy-policy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).privacy;
  return (
    <section className="py-14 sm:py-20">
      <div className="container-page max-w-3xl">
        <h1 className="text-4xl font-semibold sm:text-5xl">{t.title}</h1>
        <p className="mt-3 text-sm text-muted">
          {t.updated}: <time dateTime={LAST_UPDATED}>{LAST_UPDATED}</time>
        </p>
        <div className="mt-10 grid gap-8">
          {t.sections.map((s) => (
            <div key={s.title}>
              <h2 className="text-2xl font-semibold">{s.title}</h2>
              <p className="mt-3 text-[1.05rem] leading-relaxed text-ink/85">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
