import type { FastifyInstance } from "fastify"

export async function registerAuthRoutes(fastify: FastifyInstance) {
  // Mocked auth for MVP
  fastify.post("/auth/login", async () => {
    return {
      userId: "default-user",
      token: "mock-token",
    }
  })

  fastify.post("/auth/logout", async () => {
    return { success: true }
  })

  fastify.get("/auth/session", async () => {
    return {
      userId: "default-user",
      isAuthenticated: true,
    }
  })
}
