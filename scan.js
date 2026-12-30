// Vercel Serverless Function: membaca foto ubin mahjong lewat Claude (vision).
// Environment variables (Vercel > Project > Settings > Environment Variables):
//   ANTHROPIC_API_KEY  (wajib)  kunci API Anthropic
//   SCAN_CODE          (disarankan) kode akses sederhana agar orang lain tidak memakai kuota Anda
//   ANTHROPIC_MODEL    (opsional) default: claude-sonnet-5-5
const PROMPT = `You are reading a photo of mahjong tiles (Majiang Sport Indonesia rules). Identify every FACE-UP tile in reading order (left to right, then top to bottom).
Tile codes:
- Numbered suits: 1m-9m = characters suit (Chinese numeral above 萬); 1s-9s = bamboo suit (sticks; 1s is a bird or single stalk); 1p-9p = dots/coins suit (circles).
- Winds: E (東), S (南), W (西), N (北).
- Dragons: R (中, red), G (發, green), B (白, white dragon: blank or a framed rectangle).
- J = joker tile (marked "J" or "JOKER").
- Flowers/seasons: fr1-fr4 = red flower tiles numbered 1-4 (春夏秋冬), fb1-fb4 = dark flower tiles numbered 1-4 (梅蘭菊竹). Put flowers ONLY in "flowers", never in "tiles".
Rules: skip face-down tiles; count each physical tile once; do not invent tiles you cannot see. If unsure about a tile give your best guess and add its 1-based position in "tiles" to "uncertain".
Reply with ONLY a JSON object, no markdown:
{"tiles":["1m","2m","E"],"flowers":["fr1"],"uncertain":[2],"note":"catatan singkat dalam Bahasa Indonesia"}`;

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Gunakan POST" });
  const need = process.env.SCAN_CODE;
  if (need && req.headers["x-app-code"] !== need) return res.status(401).json({ error: "Kode akses salah" });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(500).json({ error: "ANTHROPIC_API_KEY belum diatur di Vercel" });
  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const m = /^data:image\/(jpeg|png|webp);base64,(.+)$/.exec(body.image || "");
  if (!m) return res.status(400).json({ error: "Gambar tidak valid" });
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5",
        max_tokens: 700,
        messages: [{ role: "user", content: [
          { type: "image", source: { type: "base64", media_type: "image/" + m[1], data: m[2] } },
          { type: "text", text: PROMPT }
        ] }]
      })
    });
    const j = await r.json();
    if (!r.ok) return res.status(502).json({ error: (j.error && j.error.message) || "Gagal memanggil Claude" });
    const txt = (j.content || []).map((c) => c.text || "").join("");
    const mm = /\{[\s\S]*\}/.exec(txt);
    if (!mm) return res.status(502).json({ error: "Jawaban tidak bisa dibaca" });
    return res.status(200).json(JSON.parse(mm[0]));
  } catch (e) {
    return res.status(502).json({ error: "Gagal membaca foto: " + e.message });
  }
};
