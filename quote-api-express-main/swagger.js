// swagger.js
const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Quote API",
    version: "1.0.0",
    description: "Random inspirational quote API with IP-based rate limiting"
  },
  paths: {
    "/api/quote": {
      get: {
        summary: "Get a random inspirational quote",
        responses: {
          "200": {
            description: "Quote returned",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    quote: { type: "string", example: "The only way to do great work is to love what you do. - Steve Jobs" }
                  }
                }
              }
            }
          },
          "429": {
            description: "Too Many Requests",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    error: { type: "string", example: "Rate limit exceeded. Try again in X seconds." }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};

module.exports = swaggerDocument;
