/**
 * Cloudflare Pages Worker entry point.
 *
 * This file activates Worker mode so that:
 *  - Environment variables (RESEND_API_KEY etc.) can be set in the dashboard
 *  - The functions/api/contact.ts Pages Function is picked up automatically
 *
 * All requests that don't match a Pages Function route are passed through
 * to the static asset handler.
 */
export default {
  async fetch(request: Request, env: unknown, ctx: ExecutionContext): Promise<Response> {
    // Pages Functions handle /api/* routes automatically.
    // Everything else falls through to static assets via the asset binding.
    const assetEnv = env as { ASSETS: { fetch: typeof fetch } };
    return assetEnv.ASSETS.fetch(request);
  },
};
