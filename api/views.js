export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "no-store");

  const mode = (req.query?.mode || "up") === "get" ? "get" : "up";
  const key = "btvd:views:mjal-lol";

  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (redisUrl && redisToken) {
    try {
      const endpoint = mode === "get"
        ? `${redisUrl}/get/${encodeURIComponent(key)}`
        : `${redisUrl}/incr/${encodeURIComponent(key)}`;
      const r = await fetch(endpoint, {
        headers: { Authorization: `Bearer ${redisToken}` }
      });
      if (r.ok) {
        const data = await r.json();
        const count = Number(data?.result);
        if (Number.isFinite(count)) {
          return res.status(200).json({ ok: true, count, source: "upstash" });
        }
      }
    } catch {}
  }

  // Fallback to external counters if Upstash env vars are not configured yet
  const fallbackUrls = mode === "get"
    ? [
        "https://api.counterapi.dev/v1/mjal-lol-btvd/views/get",
        "https://api.countapi.xyz/get/mjal-lol-btvd/views"
      ]
    : [
        "https://api.counterapi.dev/v1/mjal-lol-btvd/views/up",
        "https://api.countapi.xyz/hit/mjal-lol-btvd/views"
      ];

  for (const url of fallbackUrls) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 4000);
      const r = await fetch(url, { cache: "no-store", signal: ctrl.signal });
      clearTimeout(timer);
      if (!r.ok) continue;
      const data = await r.json();
      const raw = data?.count ?? data?.value ?? data?.data?.count ?? data?.data?.value;
      const count = Number(raw);
      if (Number.isFinite(count)) {
        return res.status(200).json({ ok: true, count, source: "fallback" });
      }
    } catch {}
  }

  return res.status(503).json({ ok: false, error: "views_unavailable" });
}
