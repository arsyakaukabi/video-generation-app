export const config = {
  database: {
    path: process.env.DATABASE_PATH || "./waodi.db",
  },
  port: process.env.PORT || 3001,
  nodeEnv: process.env.NODE_ENV || "development",
  aiApiKey: process.env.AI_API_KEY || "mock-key",
  aiApiUrl: process.env.AI_API_URL || "https://api.example.com/video",
}
