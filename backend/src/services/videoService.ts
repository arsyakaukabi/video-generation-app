import { query } from "../db/pool.js"
import type { VideoJob, VideoStatus, VideoMode, ListVideosResponse, ListVideosQuery } from "waodi-shared"
import { randomUUID } from "crypto"

export class VideoService {
  static async createJob(data: {
    userId: string
    mode: VideoMode
    productName: string
    description?: string
    durationSeconds?: number
    aspectRatio?: string
    rawParams: Record<string, any>
    externalJobId: string
  }): Promise<VideoJob> {
    const id = randomUUID()

    const result = await query(
      `INSERT INTO video_jobs 
       (id, user_id, mode, product_name, description, duration_seconds, aspect_ratio, raw_params, external_job_id, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'processing')
       RETURNING *`,
      [
        id,
        data.userId,
        data.mode,
        data.productName,
        data.description || null,
        data.durationSeconds || null,
        data.aspectRatio || null,
        JSON.stringify(data.rawParams),
        data.externalJobId,
      ],
    )

    return this.rowToVideoJob(result.rows[0])
  }

  static async getJobById(id: string): Promise<VideoJob | null> {
    const result = await query("SELECT * FROM video_jobs WHERE id = ?", [id])
    return result.rows.length > 0 ? this.rowToVideoJob(result.rows[0]) : null
  }

  static async listJobsByUser(userId: string, queryParams: ListVideosQuery): Promise<ListVideosResponse> {
    const page = queryParams.page || 1
    const limit = queryParams.limit || 10
    const offset = (page - 1) * limit

    let whereClause = "WHERE user_id = ?"
    const params: any[] = [userId]

    if (queryParams.search) {
      whereClause += ` AND product_name LIKE ?`
      params.push(`%${queryParams.search}%`)
    }

    if (queryParams.status) {
      whereClause += ` AND status = ?`
      params.push(queryParams.status)
    }

    if (queryParams.mode) {
      whereClause += ` AND mode = ?`
      params.push(queryParams.mode)
    }

    const countResult = await query(`SELECT COUNT(*) as count FROM video_jobs ${whereClause}`, params)
    const total = Number.parseInt(countResult.rows[0].count, 10)

    const dataResult = await query(
      `SELECT * FROM video_jobs ${whereClause} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
      [...params, limit, offset],
    )

    return {
      data: dataResult.rows.map((row) => this.rowToVideoJob(row)),
      pagination: { page, limit, total },
    }
  }

  static async updateJobStatus(id: string, status: VideoStatus, updates?: Partial<VideoJob>): Promise<VideoJob> {
    const updateFields: string[] = ["status = ?", "updated_at = CURRENT_TIMESTAMP"]
    const params: any[] = [status, id]

    if (updates?.videoUrl) {
      updateFields.push(`video_url = ?`)
      params.push(updates.videoUrl)
    }

    if (updates?.thumbnailUrl) {
      updateFields.push(`thumbnail_url = ?`)
      params.push(updates.thumbnailUrl)
    }

    const result = await query(`UPDATE video_jobs SET ${updateFields.join(", ")} WHERE id = ? RETURNING *`, [
      ...params.slice(0, -1),
      params[params.length - 1],
    ])

    return this.rowToVideoJob(result.rows[0])
  }

  private static rowToVideoJob(row: any): VideoJob {
    return {
      id: row.id,
      userId: row.user_id,
      mode: row.mode,
      status: row.status,
      productName: row.product_name,
      description: row.description,
      durationSeconds: row.duration_seconds,
      aspectRatio: row.aspect_ratio,
      thumbnailUrl: row.thumbnail_url,
      videoUrl: row.video_url,
      rawParams: typeof row.raw_params === "string" ? JSON.parse(row.raw_params) : row.raw_params,
      externalJobId: row.external_job_id,
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
    }
  }
}
