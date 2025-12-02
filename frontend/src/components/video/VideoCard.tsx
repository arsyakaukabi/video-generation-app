import type { VideoJob } from "waodi-shared"
import { i18n } from "../../lib/i18n"

interface VideoCardProps {
  video: VideoJob
}

function VideoCard({ video }: VideoCardProps) {
  const getModeLabel = (mode: string) => {
    switch (mode) {
      case "basic":
        return i18n.modeBasic
      case "pro":
        return i18n.modePro
      case "storyboard":
        return i18n.modeStoryboard
      case "duplicate":
        return i18n.modeDuplicate
      default:
        return mode
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "processing":
        return i18n.processing
      case "succeeded":
        return i18n.succeeded
      case "failed":
        return i18n.failed
      default:
        return status
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "processing":
        return "bg-yellow-100 text-yellow-800"
      case "succeeded":
        return "bg-green-100 text-green-800"
      case "failed":
        return "bg-red-100 text-red-800"
      default:
        return ""
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 flex gap-4">
      {/* Thumbnail */}
      {video.thumbnailUrl ? (
        <img
          src={video.thumbnailUrl || "/placeholder.svg"}
          alt={video.productName}
          className="w-24 h-24 rounded-lg object-cover"
        />
      ) : (
        <div className="w-24 h-24 rounded-lg bg-gray-200 flex items-center justify-center text-gray-400">🎬</div>
      )}

      {/* Content */}
      <div className="flex-1">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-gray-800">{video.productName}</h3>
            <p className="text-sm text-gray-600 mt-1 line-clamp-2">{video.description}</p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusColor(video.status)}`}
          >
            {getStatusLabel(video.status)}
          </span>
        </div>

        <div className="mt-3 flex items-center gap-4 text-sm text-gray-600">
          <span>📅 {new Date(video.createdAt).toLocaleDateString("id-ID")}</span>
          <span>⏱️ {video.durationSeconds}s</span>
          <span>📐 {video.aspectRatio}</span>
          <span className="ml-auto text-xs bg-pink-100 text-pink-700 px-2 py-1 rounded">
            {getModeLabel(video.mode)}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm font-medium transition">
          ▶ {i18n.watch}
        </button>
        <button className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 text-sm font-medium transition">
          ⬇ {i18n.download}
        </button>
      </div>
    </div>
  )
}

export default VideoCard
