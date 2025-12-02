import type { VideoJob, VideoStatus, VideoMode } from "waodi-shared"

export class VideoJobModel {
  static async create(data: {
    userId: string
    mode: VideoMode
    productName: string
    description?: string
    durationSeconds?: number
    aspectRatio?: string
    rawParams: Record<string, any>
  }): Promise<VideoJob> {
    // This will be implemented with DB query
    throw new Error("Not implemented")
  }

  static async findById(id: string): Promise<VideoJob | null> {
    throw new Error("Not implemented")
  }

  static async findByUser(userId: string, limit = 10, offset = 0): Promise<VideoJob[]> {
    throw new Error("Not implemented")
  }

  static async updateStatus(id: string, status: VideoStatus, data?: Partial<VideoJob>): Promise<VideoJob> {
    throw new Error("Not implemented")
  }
}
