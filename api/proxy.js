// api/proxy.js — Vercel proxy для Glowmi
// Проксирует запросы от Mini App на VPS
// Решает проблему HTTPS (Vercel) → HTTP/HTTPS (VPS)

const VPS_URL = process.env.VPS_URL;

export default async function handler(req, res) {
  // CORS
  res.setHeader("Access-Control-Allow-Origin",  "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, X-Init-Data, X-Dev-User");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (!VPS_URL) {
    console.error("VPS_URL is not set in environment variables");
    return res.status(500).json({ error: "server_misconfigured", message: "VPS_URL not set" });
  }

  // Определяем путь — убираем /api/proxy и берём остаток
  // /api/proxy/api/state → /api/state
  const rawPath = req.url.replace(/^\/api\/proxy/, "") || "/";
  const targetUrl = `${VPS_URL}${rawPath}`;

  try {
    const fetchOptions = {
      method:  req.method,
      headers: {
        "Content-Type":  "application/json",
        "X-Init-Data":   req.headers["x-init-data"]  || "",
        "X-Dev-User":    req.headers["x-dev-user"]   || "",
        "X-Forwarded-For": req.headers["x-forwarded-for"] || "",
      },
    };

    // Тело запроса для POST
    if (req.method === "POST" && req.body) {
      fetchOptions.body = JSON.stringify(req.body);
    }

    const response = await fetch(targetUrl, fetchOptions);
    const data     = await response.json();

    return res.status(response.status).json(data);

  } catch (error) {
    console.error("Proxy error:", error.message, "→", targetUrl);
    return res.status(502).json({
      error:   "proxy_error",
      message: "Upstream server unavailable",
    });
  }
}
