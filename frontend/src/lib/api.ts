import type {
  CreateBasicVideoRequest,
  CreateProVideoRequest,
  CreateStoryboardVideoRequest,
  CreateDuplicateVideoRequest,
  VideoJob,
  ListVideosResponse,
  ListVideosQuery,
} from "waodi-shared"

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api"

export async function createBasicVideo(data: CreateBasicVideoRequest): Promise<VideoJob> {
  const response = await fetch(`${API_URL}/videos/basic`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  if (!response.ok) throw new Error("Failed to create video")
  return response.json()
}

export async function createProVideo(data: CreateProVideoRequest): Promise<VideoJob> {
  const response = await fetch(`${API_URL}/videos/pro`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  if (!response.ok) throw new Error("Failed to create video")
  return response.json()
}

export async function createStoryboardVideo(data: CreateStoryboardVideoRequest): Promise<VideoJob> {
  const response = await fetch(`${API_URL}/videos/storyboard`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  if (!response.ok) throw new Error("Failed to create video")
  return response.json()
}

export async function createDuplicateVideo(data: CreateDuplicateVideoRequest): Promise<VideoJob> {
  const response = await fetch(`${API_URL}/videos/duplicate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  if (!response.ok) throw new Error("Failed to create video")
  return response.json()
}

export async function listVideos(query: ListVideosQuery = {}): Promise<ListVideosResponse> {
  const params = new URLSearchParams()
  if (query.page) params.append("page", String(query.page))
  if (query.limit) params.append("limit", String(query.limit))
  if (query.search) params.append("search", query.search)
  if (query.status) params.append("status", query.status)
  if (query.mode) params.append("mode", query.mode)

  const response = await fetch(`${API_URL}/videos?${params.toString()}`)
  if (!response.ok) throw new Error("Failed to list videos")
  return response.json()
}

export async function getVideo(id: string): Promise<VideoJob> {
  const response = await fetch(`${API_URL}/videos/${id}`)
  if (!response.ok) throw new Error("Failed to get video")
  return response.json()
}

export async function checkVideoStatus(id: string): Promise<VideoJob> {
  const response = await fetch(`${API_URL}/videos/${id}/status`)
  if (!response.ok) throw new Error("Failed to check status")
  return response.json()
}

export async function analyzeReferenceVideo(language: "id" | "en"): Promise<any> {
  // Mock analysis endpoint
  const response = await fetch(`${API_URL}/videos/dummy/analyze-reference`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ language }),
  })
  if (!response.ok) throw new Error("Failed to analyze video")
  return response.json()
}
