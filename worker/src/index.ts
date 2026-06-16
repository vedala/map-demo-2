/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Bind resources to your worker in `wrangler.jsonc`. After adding bindings, a type definition for the
 * `Env` object can be regenerated with `npm run cf-typegen`.
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

export default {
	async fetch(request: Request, env: { MAPTILER_KEY: string}): Promise<Response> {
		const url = new URL(request.url);

		const maptilerUrl = new URL(
			`https://api.maptiler.com${url.pathname}`
		);

		url.searchParams.forEach((value, key) => {
			maptilerUrl.searchParams.set(key, value);
		});

		maptilerUrl.searchParams.set('key', env.MAPTILER_KEY);

		const response = await fetch(maptilerUrl.toString(), {
			headers: request.headers,
		});

		const responseHeaders = new Headers(response.headers);
		responseHeaders.set('Access-Control-Allow-Origin', '*');

		return new Response(response.body, {
			status: response.status,
			headers: responseHeaders,
		});
	},
}
