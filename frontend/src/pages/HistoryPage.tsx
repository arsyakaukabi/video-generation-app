"use client"

import { useState } from "react"
import useSWR from "swr"
import { i18n } from "../lib/i18n"
import { listVideos } from "../lib/api"
import VideoCard from "../components/video/VideoCard"

function HistoryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const {
    data: result,
    isLoading,
    error,
  } = useSWR(`/videos?search=${searchTerm}`, () => listVideos({ search: searchTerm }))

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">{i18n.videoHistoryTitle}</h1>
      <p className="text-pink-500 mb-6">{i18n.videoHistorySubtitle}</p>

      {/* Search Bar */}
      <div className="mb-8">
        <input
          type="text"
          placeholder={i18n.searchByProductName}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
        />
      </div>

      {/* Video List */}
      <div className="space-y-4">
        {isLoading && <p className="text-gray-500">{i18n.processing}...</p>}
        {error && <p className="text-red-500">{i18n.errorGenerating}</p>}
        {result?.data && result.data.length > 0 ? (
          result.data.map((video) => <VideoCard key={video.id} video={video} />)
        ) : (
          <p className="text-gray-500">{i18n.noVideosYet}</p>
        )}
      </div>
    </div>
  )
}

export default HistoryPage
