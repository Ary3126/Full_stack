/**
 * Week 4 Extra Practice Task:
 * Reusable Express Middleware for Auth Header Validation & Basic Rate Limiting
 */

function requireAuthHeader(req, res, next) {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ") || authHeader.length <= 7) {
    return res.status(401).json({ error: "Unauthorized: Missing or invalid Bearer token" });
  }
  req.token = authHeader.slice(7).trim();
  next();
}

function createRateLimiter({ windowMs = 60_000, maxRequests = 30 } = {}) {
  const hits = new Map();

  return function rateLimiter(req, res, next) {
    const ip = req.ip || req.connection?.remoteAddress || "unknown";
    const now = Date.now();
    const record = hits.get(ip) || { count: 0, startTime: now };

    if (now - record.startTime > windowMs) {
      record.count = 1;
      record.startTime = now;
    } else {
      record.count += 1;
    }

    hits.set(ip, record);

    if (record.count > maxRequests) {
      return res.status(429).json({ error: "Too many requests, please try again later." });
    }
    next();
  };
}

module.exports = { requireAuthHeader, createRateLimiter };
