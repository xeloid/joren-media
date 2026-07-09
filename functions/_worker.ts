/**
 * Cloudflare Pages Worker entry point.
 *
 * This file activates Worker mode so that:
 *  - Environment variables (RESEND_API_KEY etc.) can be set in the dashboard
 *  - The functions/api/contact.ts Pages Function is manually routed here
 *
 * All requests that don't match a Pages Function route are passed through
 * to the static asset handler.
 */

import { onRequestPost, onRequestOptions } from './api/contact';

export default {
  async fetch(request: Request, env: unknown, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    
    // Handle /api/contact endpoint
    if (url.pathname === '/api/contact') {
      if (request.method === 'OPTIONS') {
        return onRequestOptions({ request, env, ctx, params: {}, data: {} });
      }
      if (request.method === 'POST') {
        return onRequestPost({ request, env, ctx, params: {}, data: {} });
      }
      // Method not allowed for other methods
      return new Response('Method Not Allowed', { status: 405 });
    }
    
    // Everything else falls through to static assets via the asset binding.
    const assetEnv = env as { ASSETS: { fetch: typeof fetch } };
    return assetEnv.ASSETS.fetch(request);
  },
};
