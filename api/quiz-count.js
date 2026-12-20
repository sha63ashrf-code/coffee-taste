// عدّاد من أكمل الاختبار — يعمل على Vercel مع قاعدة Upstash Redis
// (Vercel → Storage → Upstash for Redis → Connect to project يضيف المتغيرات تلقائياً)
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
// v2: شخص واحد = عدّة واحدة (كل جهاز يُحسب مرة واحدة فقط)
const KEY = 'dfc:quiz_people';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ count: null });
  }
  if (!URL_ || !TOKEN) return res.status(503).json({ count: null, error: 'storage-not-connected' });
  try {
    const r = await fetch(URL_, {
      method: 'POST',
      headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(req.method === 'POST' ? ['INCR', KEY] : ['GET', KEY]),
    });
    const j = await r.json();
    if (!r.ok || j.error) throw new Error(j.error || r.status);
    return res.status(200).json({ count: Number(j.result || 0) });
  } catch (e) {
    return res.status(502).json({ count: null });
  }
}
