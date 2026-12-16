import { cacheLife } from "next/cache";

/** Current year for the copyright line, cached so the page can still be prerendered. */
export async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
