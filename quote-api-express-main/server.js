// server.js
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const swaggerUi = require('swagger-ui-express');
const requestLogger = require('./requestLogger');
const swaggerDocument = require('./swagger');
const quotes = require('./quotes');

const app = express();
const PORT = process.env.PORT || 3000;

// Trust proxy for rate limiting behind reverse proxies
app.set('trust proxy', 1);




// Serve Swagger documentation
app.use('/api-docs', 
  swaggerUi.serve, 
  swaggerUi.setup(swaggerDocument, {
    explorer: true,
    customCss: '.swagger-ui .topbar { display: none }'
  })
);
// Middleware
app.use(cors());
app.use(express.json({ limit: '10kb' }));
app.use(requestLogger);

// Rate limiting
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5, // limit each IP to 5 requests per windowMs
  message: {
    error: 'Rate limit exceeded. Try again in 1 minute.'
  }
});

// Routes
/**
 * @swagger
 * /api/quote:
 *   get:
 *     summary: Get a random inspirational quote
 *     responses:
 *       200:
 *         description: A random quote
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 quote:
 *                   type: string
 *                   example: "The only way to do great work is to love what you do. - Steve Jobs"
 *       429:
 *         description: Too many requests
 */
app.get('/api/quote', limiter, (req, res) => {
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  res.json({ quote: randomQuote });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Add this before the 404 handler
app.get('/', (req, res) => {
  res.send(`
    <h1>🚀 Quote API</h1>
    <p>Welcome to the Quote API! Here are the available endpoints:</p>
    <ul>
      <li><a href="/api/quote">/api/quote</a> - Get a random quote</li>
      <li><a href="/api-docs">/api-docs</a> - API Documentation (Swagger)</li>
      <li><a href="/health">/health</a> - Health check</li>
    </ul>
  `);
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

// Serve Swagger documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📚 API Documentation: http://localhost:${PORT}/api-docs`);
});

module.exports = app; // for testing