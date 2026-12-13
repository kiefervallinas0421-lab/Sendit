// Returns TURN/STUN servers from Metered. Credentials stay in Netlify env vars.
const H = { 'content-type': 'application/json', 'cache-control': 'no-store' };
export default async () => {
  const app = process.env.METERED_APP, key = process.env.METERED_API_KEY;
  if (!app || !key) return new Response('[]', { headers: H });
  try {
    const r = await fetch(`https://${app}.metered.live/api/v1/turn/credentials?apiKey=${encodeURIComponent(key)}`);
    if (!r.ok) throw new Error('bad status');
    return new Response(JSON.stringify(await r.json()), { headers: H });
  } catch {
    return new Response('[]', { headers: H });
  }
};
