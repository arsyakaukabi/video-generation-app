// Video Job Types
export type VideoMode = "basic" | "pro" | "storyboard" | "duplicate"
export type VideoStatus = "processing" | "succeeded" | "failed"
export type AspectRatio = "9:16" | "1:1" | "16:9"

export interface VideoJob {
  id: string
  userId: string
  mode: VideoMode
  status: VideoStatus
  productName: string
  description?: string
  durationSeconds?: number
  aspectRatio?: AspectRatio
  thumbnailUrl?: string
  videoUrl?: string
  rawParams: Record<string, any>
  externalJobId?: string
  createdAt: Date
  updatedAt: Date
}

// Request Payloads
export interface CreateBasicVideoRequest {
  productName: string
  description: string
  aiModel: string
  generationType: "text-to-video" | "image-to-video"
  duration: number
  resolution: string
  aspectRatio: AspectRatio
  // imageFile not in JSON payload, uploaded separately if needed
}

export interface CreateProVideoRequest extends CreateBasicVideoRequest {
  videoType: "organik" | "ads"
  modelGender: "wanita" | "pria"
  modelAge: string
  hijab: "pakai" | "tidak-pakai"
  focusArea: string
  beforeAfter: boolean
  productCategory: string
  videoStyle: string
  salesApproach: "soft-selling" | "hard-selling"
  dominantColor: string // Hex
}

export interface Scene {
  title?: string
  description: string
  duration: number
  focusShot: string
}

export interface CreateStoryboardVideoRequest {
  productName: string
  globalVisualStyle: string
  musicVibe: string
  scenes: Scene[]
  aspectRatio: AspectRatio
  durationSeconds?: number
}

export interface CreateDuplicateVideoRequest {
  productName: string
  analysisLanguage: "id" | "en"
  finalDescription?: string
  targetDuration?: number
  additionalNotes?: string
}

export interface VideoAnalysis {
  scenes: Array<{
    name: string
    description: string
  }>
  styleNotes: string
  pacing: string
  tone: string
}

export interface ListVideosQuery {
  page?: number
  limit?: number
  search?: string
  status?: VideoStatus
  mode?: VideoMode
}

export interface ListVideosResponse {
  data: VideoJob[]
  pagination: {
    page: number
    limit: number
    total: number
  }
}
