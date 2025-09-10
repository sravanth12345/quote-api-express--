// requestLogger.js
const { getClientIp } = require('./ipUtils');

function requestLogger(req, res, next) {
  const start = Date.now();
  const ip = getClientIp(req);
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${new Date().toISOString()} - ${ip} ${req.method} ${req.originalUrl} -> ${res.statusCode} ${duration}ms`);
  });
  next();
}

module.exports = requestLogger;
