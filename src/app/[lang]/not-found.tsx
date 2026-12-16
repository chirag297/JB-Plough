import Link from "next/link";
import { getDictionary } from "@/i18n/get-dictionary";
import { buttonClass } from "@/components/ui/button";

// not-found does not receive params; English copy with a link to both language home pages.
export default function NotFound() {
  const en = getDictionary("en").notFound;
  const gu = getDictionary("gu").notFound;
  return (
    <section className="py-24">
      <div className="container-page max-w-2xl">
        <p className="font-heading text-7xl font-bold text-orange">404</p>
        <h1 className="mt-4 text-4xl font-semibold">{en.title}</h1>
        <p className="mt-3 text-lg text-muted">{en.body}</p>
        <p className="mt-2 text-lg text-muted" lang="gu-IN">
          {gu.body}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/en" className={buttonClass("primary")}>
            {en.home}
          </Link>
          <Link href="/gu" className={buttonClass("outline")} lang="gu-IN">
            {gu.home}
          </Link>
        </div>
      </div>
    </section>
  );
}
