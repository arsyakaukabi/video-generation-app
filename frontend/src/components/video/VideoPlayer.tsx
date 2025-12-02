"use client"

interface VideoPlayerProps {
  videoUrl: string
  onClose: () => void
}

function VideoPlayer({ videoUrl, onClose }: VideoPlayerProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="relative w-full max-w-4xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-white hover:text-gray-300 text-2xl">
          ✕
        </button>
        <video src={videoUrl} controls className="w-full rounded-lg" autoPlay />
      </div>
    </div>
  )
}

export default VideoPlayer
