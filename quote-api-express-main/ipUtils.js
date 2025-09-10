// ipUtils.js
function getClientIp(req) {
  const headerCandidates = [
    "x-forwarded-for",
    "x-real-ip",
    "cf-connecting-ip",
    "forwarded"
  ];
  for (const h of headerCandidates) {
    const val = req.headers[h];
    if (val && val.trim()) {
      return val.split(",")[0].trim();
    }
  }
  if (req.ip) return req.ip;
  return req.connection && req.connection.remoteAddress ? req.connection.remoteAddress : "unknown";
}

module.exports = { getClientIp };
