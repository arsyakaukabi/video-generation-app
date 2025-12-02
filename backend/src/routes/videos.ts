import type { FastifyInstance } from "fastify"
import { VideoService } from "../services/videoService.js"
import { AIService } from "../services/aiService.js"
import type {
  CreateBasicVideoRequest,
  CreateProVideoRequest,
  CreateStoryboardVideoRequest,
  CreateDuplicateVideoRequest,
  ListVideosQuery,
} from "waodi-shared"

const MOCK_USER_ID = "default-user"

export async function registerVideoRoutes(fastify: FastifyInstance) {
  // POST /api/videos/basic
  fastify.post<{ Body: CreateBasicVideoRequest }>("/videos/basic", async (request, reply) => {
    try {
      const aiResponse = await AIService.generateBasic(request.body)

      const job = await VideoService.createJob({
        userId: MOCK_USER_ID,
        mode: "basic",
        productName: request.body.productName,
        description: request.body.description,
        durationSeconds: request.body.duration,
        aspectRatio: request.body.aspectRatio,
        rawParams: request.body,
        externalJobId: aiResponse.jobId,
      })

      reply.code(201)
      return {
        id: job.id,
        mode: job.mode,
        status: job.status,
        productName: job.productName,
        message: "Video generation started",
      }
    } catch (error) {
      fastify.log.error(error)
      reply.code(500)
      return { error: "Failed to create video" }
    }
  })

  // POST /api/videos/pro
  fastify.post<{ Body: CreateProVideoRequest }>("/videos/pro", async (request, reply) => {
    try {
      const aiResponse = await AIService.generatePro(request.body)

      const job = await VideoService.createJob({
        userId: MOCK_USER_ID,
        mode: "pro",
        productName: request.body.productName,
        description: request.body.description,
        durationSeconds: request.body.duration,
        aspectRatio: request.body.aspectRatio,
        rawParams: request.body,
        externalJobId: aiResponse.jobId,
      })

      reply.code(201)
      return { id: job.id, mode: job.mode, status: job.status }
    } catch (error) {
      fastify.log.error(error)
      reply.code(500)
      return { error: "Failed to create video" }
    }
  })

  // POST /api/videos/storyboard
  fastify.post<{ Body: CreateStoryboardVideoRequest }>("/videos/storyboard", async (request, reply) => {
    try {
      const aiResponse = await AIService.generateStoryboard(request.body)

      const job = await VideoService.createJob({
        userId: MOCK_USER_ID,
        mode: "storyboard",
        productName: request.body.productName,
        durationSeconds: request.body.durationSeconds,
        aspectRatio: request.body.aspectRatio,
        rawParams: request.body,
        externalJobId: aiResponse.jobId,
      })

      reply.code(201)
      return { id: job.id, mode: job.mode, status: job.status }
    } catch (error) {
      fastify.log.error(error)
      reply.code(500)
      return { error: "Failed to create video" }
    }
  })

  // POST /api/videos/duplicate
  fastify.post<{ Body: CreateDuplicateVideoRequest }>("/videos/duplicate", async (request, reply) => {
    try {
      // Note: In real implementation, parse multipart form with video file
      const aiResponse = await AIService.generateFromReference({
        ...request.body,
        analysis: {
          scenes: [],
          styleNotes: "",
          pacing: "",
          tone: "",
        },
      })

      const job = await VideoService.createJob({
        userId: MOCK_USER_ID,
        mode: "duplicate",
        productName: request.body.productName,
        description: request.body.finalDescription,
        durationSeconds: request.body.targetDuration,
        rawParams: request.body,
        externalJobId: aiResponse.jobId,
      })

      reply.code(201)
      return { id: job.id, mode: job.mode, status: job.status }
    } catch (error) {
      fastify.log.error(error)
      reply.code(500)
      return { error: "Failed to create video" }
    }
  })

  // GET /api/videos
  fastify.get<{ Querystring: ListVideosQuery }>("/videos", async (request, reply) => {
    try {
      const result = await VideoService.listJobsByUser(MOCK_USER_ID, request.query)
      return result
    } catch (error) {
      fastify.log.error(error)
      reply.code(500)
      return { error: "Failed to list videos" }
    }
  })

  // GET /api/videos/:id
  fastify.get<{ Params: { id: string } }>("/videos/:id", async (request, reply) => {
    try {
      const job = await VideoService.getJobById(request.params.id)
      if (!job) {
        reply.code(404)
        return { error: "Video not found" }
      }
      return job
    } catch (error) {
      fastify.log.error(error)
      reply.code(500)
      return { error: "Failed to fetch video" }
    }
  })

  // GET /api/videos/:id/status
  fastify.get<{ Params: { id: string } }>("/videos/:id/status", async (request, reply) => {
    try {
      const job = await VideoService.getJobById(request.params.id)
      if (!job) {
        reply.code(404)
        return { error: "Video not found" }
      }

      // Poll AI service for latest status
      if (job.status === "processing" && job.externalJobId) {
        const aiStatus = await AIService.pollJobStatus(job.externalJobId)
        if (aiStatus.status === "completed") {
          const updated = await VideoService.updateJobStatus(request.params.id, "succeeded", {
            videoUrl: aiStatus.videoUrl,
            thumbnailUrl: aiStatus.thumbnailUrl,
          })
          return updated
        }
      }

      return job
    } catch (error) {
      fastify.log.error(error)
      reply.code(500)
      return { error: "Failed to check status" }
    }
  })

  // POST /api/videos/:id/analyze-reference
  fastify.post<{ Params: { id: string }; Body: { language: "id" | "en" } }>(
    "/videos/:id/analyze-reference",
    async (request, reply) => {
      try {
        // Mock: return static analysis
        // In real implementation, upload video and call AI analysis endpoint
        const analysis = await AIService.analyzeReferenceVideo(Buffer.alloc(0), request.body.language)
        return { analysis }
      } catch (error) {
        fastify.log.error(error)
        reply.code(500)
        return { error: "Failed to analyze video" }
      }
    },
  )

  // GET /api/videos/:id/download
  fastify.get<{ Params: { id: string } }>("/videos/:id/download", async (request, reply) => {
    try {
      const job = await VideoService.getJobById(request.params.id)
      if (!job || !job.videoUrl) {
        reply.code(404)
        return { error: "Video not found" }
      }

      // In real implementation, stream from storage or redirect to CDN
      reply.redirect(job.videoUrl)
    } catch (error) {
      fastify.log.error(error)
      reply.code(500)
      return { error: "Failed to download video" }
    }
  })
}
