"use client"

import type React from "react"
import { useState } from "react"
import { i18n } from "../../lib/i18n"
import { createProVideo } from "../../lib/api"

function ProForm() {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    productName: "",
    description: "",
    aiModel: "sora-2",
    generationType: "text-to-video" as "text-to-video" | "image-to-video",
    duration: 10,
    resolution: "1080p",
    aspectRatio: "9:16" as "9:16" | "1:1" | "16:9",
    videoType: "organik" as "organik" | "ads",
    modelGender: "wanita" as "wanita" | "pria",
    modelAge: "6-10-tahun",
    hijab: "tidak-pakai" as "pakai" | "tidak-pakai",
    focusArea: "wajah",
    beforeAfter: false,
    productCategory: "bodycare",
    videoStyle: "elegant-luxury",
    salesApproach: "soft-selling" as "soft-selling" | "hard-selling",
    dominantColor: "#FF5733",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await createProVideo(formData)
      alert("Pro video generation started!")
    } catch (error) {
      alert("Failed to create video")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic fields */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.productName}</label>
        <input
          type="text"
          name="productName"
          value={formData.productName}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.describeVideo}</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          required
        />
      </div>

      {/* Pro-specific fields */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.videoType}</label>
        <div className="flex gap-4">
          <label className="flex items-center">
            <input
              type="radio"
              name="videoType"
              value="organik"
              checked={formData.videoType === "organik"}
              onChange={handleChange}
              className="mr-2"
            />
            {i18n.organic}
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="videoType"
              value="ads"
              checked={formData.videoType === "ads"}
              onChange={handleChange}
              className="mr-2"
            />
            {i18n.ads}
          </label>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.modelGender}</label>
          <select
            name="modelGender"
            value={formData.modelGender}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          >
            <option value="wanita">{i18n.female}</option>
            <option value="pria">{i18n.male}</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.modelAge}</label>
          <select
            name="modelAge"
            value={formData.modelAge}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          >
            <option value="6-10-tahun">6-10 tahun</option>
            <option value="dewasa-muda">Dewasa muda</option>
            <option value="dewasa">Dewasa</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.focusBodyArea}</label>
          <select
            name="focusArea"
            value={formData.focusArea}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          >
            <option value="wajah">Wajah</option>
            <option value="tangan">Tangan</option>
            <option value="leher">Leher</option>
          </select>
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="beforeAfter"
            checked={formData.beforeAfter}
            onChange={handleChange}
            className="w-4 h-4"
          />
          <span className="text-sm font-medium text-gray-700">{i18n.beforeAfter}</span>
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.hijab}</label>
        <div className="flex gap-4">
          <label className="flex items-center">
            <input
              type="radio"
              name="hijab"
              value="pakai"
              checked={formData.hijab === "pakai"}
              onChange={handleChange}
              className="mr-2"
            />
            {i18n.wearHijab}
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="hijab"
              value="tidak-pakai"
              checked={formData.hijab === "tidak-pakai"}
              onChange={handleChange}
              className="mr-2"
            />
            {i18n.noHijab}
          </label>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.productCategory}</label>
          <select
            name="productCategory"
            value={formData.productCategory}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          >
            <option value="bodycare">Bodycare</option>
            <option value="skincare">Skincare</option>
            <option value="makeup">Makeup</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.videoStyle}</label>
          <select
            name="videoStyle"
            value={formData.videoStyle}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          >
            <option value="elegant-luxury">Elegant & Luxury</option>
            <option value="fun">Fun</option>
            <option value="casual">Casual</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.salesApproach}</label>
        <div className="flex gap-4">
          <label className="flex items-center">
            <input
              type="radio"
              name="salesApproach"
              value="soft-selling"
              checked={formData.salesApproach === "soft-selling"}
              onChange={handleChange}
              className="mr-2"
            />
            {i18n.softSelling}
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="salesApproach"
              value="hard-selling"
              checked={formData.salesApproach === "hard-selling"}
              onChange={handleChange}
              className="mr-2"
            />
            {i18n.hardSelling}
          </label>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.dominantColor}</label>
        <input
          type="color"
          name="dominantColor"
          value={formData.dominantColor}
          onChange={handleChange}
          className="w-12 h-10 border border-gray-300 rounded-lg"
        />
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

export default ProForm
