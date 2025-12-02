import Fastify from "fastify"
import cors from "@fastify/cors"
import { registerVideoRoutes } from "./routes/videos.js"
import { registerAuthRoutes } from "./routes/auth.js"
import { registerHealthRoutes } from "./routes/health.js"

export async function createServer() {
  const fastify = Fastify({
    logger: true,
  })

  await fastify.register(cors, { origin: true })

  // Register routes
  await fastify.register(registerHealthRoutes)
  await fastify.register(registerAuthRoutes)
  await fastify.register(registerVideoRoutes, { prefix: "/api" })

  return fastify
}
