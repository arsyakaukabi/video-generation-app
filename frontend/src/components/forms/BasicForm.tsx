"use client"

import type React from "react"
import { useState } from "react"
import { i18n } from "../../lib/i18n"
import { createBasicVideo } from "../../lib/api"

function BasicForm() {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    productName: "",
    description: "",
    aiModel: "sora-2",
    generationType: "text-to-video" as "text-to-video" | "image-to-video",
    duration: 10,
    resolution: "1080p",
    aspectRatio: "16:9" as "16:9" | "9:16" | "1:1",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await createBasicVideo(formData)
      alert("Video generation started!")
      setFormData({
        productName: "",
        description: "",
        aiModel: "sora-2",
        generationType: "text-to-video",
        duration: 10,
        resolution: "1080p",
        aspectRatio: "16:9",
      })
    } catch (error) {
      alert("Failed to create video")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.productName}</label>
        <input
          type="text"
          name="productName"
          value={formData.productName}
          onChange={handleChange}
          placeholder="e.g., Glowkids"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.describeVideo}</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Deskripsikan video yang ingin dibuat..."
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.selectAIModel}</label>
        <select
          name="aiModel"
          value={formData.aiModel}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
        >
          <option value="sora-2">Sora 2 – 1080p</option>
          <option value="sora-1">Sora 1 – 720p</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.generationType}</label>
        <div className="flex gap-4">
          <label className="flex items-center">
            <input
              type="radio"
              name="generationType"
              value="text-to-video"
              checked={formData.generationType === "text-to-video"}
              onChange={handleChange}
              className="mr-2"
            />
            {i18n.textToVideo}
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="generationType"
              value="image-to-video"
              checked={formData.generationType === "image-to-video"}
              onChange={handleChange}
              className="mr-2"
            />
            {i18n.imageToVideo}
          </label>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.videoDuration}</label>
          <select
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          >
            <option value={5}>5s</option>
            <option value={10}>10s</option>
            <option value={15}>15s</option>
            <option value={30}>30s</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.resolution}</label>
          <select
            name="resolution"
            value={formData.resolution}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          >
            <option value="720p">720p</option>
            <option value="1080p">1080p</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.aspectRatio}</label>
          <select
            name="aspectRatio"
            value={formData.aspectRatio}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          >
            <option value="9:16">9:16</option>
            <option value="1:1">1:1</option>
            <option value="16:9">16:9</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full px-6 py-3 bg-gradient-to-r from-pink-400 to-purple-400 text-white font-semibold rounded-lg hover:opacity-90 transition disabled:opacity-50"
      >
        {loading ? "Generating..." : i18n.generate}
      </button>
    </form>
  )
}

export default BasicForm
