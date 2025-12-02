import { createServer } from "./server.js"
import { initializeDatabase } from "./db/init.js"

const PORT = process.env.PORT || 3001

async function start() {
  // Initialize SQLite database
  initializeDatabase()

  const server = await createServer()

  try {
    await server.listen({ port: Number(PORT), host: "0.0.0.0" })
    console.log(`[WAODI Backend] Server listening on http://localhost:${PORT}`)
  } catch (err) {
    server.log.error(err)
    process.exit(1)
  }
}

start()
