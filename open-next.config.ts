import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * OpenNext config for Cloudflare Workers.
 *
 * The site has no revalidation: every page is prerendered at build time. The static-assets
 * incremental cache serves those prerendered pages straight from Workers static assets,
 * so no R2 / KV storage is needed. If revalidation or on-demand caching is added later,
 * switch to the R2 incremental cache (see https://opennext.js.org/cloudflare/caching).
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
