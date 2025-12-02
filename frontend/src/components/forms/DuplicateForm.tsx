"use client"

import type React from "react"
import { useState } from "react"
import { i18n } from "../../lib/i18n"
import { createDuplicateVideo, analyzeReferenceVideo } from "../../lib/api"
import type { VideoAnalysis } from "waodi-shared"

function DuplicateForm() {
  const [loading, setLoading] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<VideoAnalysis | null>(null)
  const [formData, setFormData] = useState({
    productName: "",
    analysisLanguage: "id" as "id" | "en",
    finalDescription: "",
    targetDuration: 10,
    additionalNotes: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleAnalyze = async () => {
    setAnalyzing(true)
    try {
      const result = await analyzeReferenceVideo(formData.analysisLanguage)
      setAnalysis(result.analysis)
    } catch (error) {
      alert("Failed to analyze video")
    } finally {
      setAnalyzing(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await createDuplicateVideo(formData)
      alert("Duplicate video generation started!")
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
          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          required
        />
      </div>

      {!analysis ? (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.uploadReferenceVideo}</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <p className="text-gray-500">Klik untuk upload video</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.analysisLanguage}</label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, analysisLanguage: "id" })}
                className={`flex-1 px-4 py-2 rounded-lg border ${formData.analysisLanguage === "id" ? "border-pink-500 bg-pink-50 text-pink-500" : "border-gray-300"}`}
              >
                🇮🇩 Indonesia
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, analysisLanguage: "en" })}
                className={`flex-1 px-4 py-2 rounded-lg border ${formData.analysisLanguage === "en" ? "border-pink-500 bg-pink-50 text-pink-500" : "border-gray-300"}`}
              >
                🇬🇧 English
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAnalyze}
            disabled={analyzing}
            className="w-full px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:opacity-50"
          >
            {analyzing ? "Analyzing..." : i18n.analyzeVideo}
          </button>
        </>
      ) : (
        <>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-medium text-blue-900 mb-2">Hasil Analisis</h3>
            <div className="space-y-2 text-sm text-blue-800">
              <p>
                <strong>Scenes:</strong> {analysis.scenes.map((s) => s.name).join(", ")}
              </p>
              <p>
                <strong>Style:</strong> {analysis.styleNotes}
              </p>
              <p>
                <strong>Pacing:</strong> {analysis.pacing}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAnalysis(null)}
              className="mt-3 text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              ← Upload video baru
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.finalDescription}</label>
            <textarea
              name="finalDescription"
              value={formData.finalDescription}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              placeholder="Sesuaikan deskripsi video..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Target Duration</label>
              <input
                type="number"
                name="targetDuration"
                value={formData.targetDuration}
                onChange={handleChange}
                min={5}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.additionalNotes}</label>
              <input
                type="text"
                name="additionalNotes"
                value={formData.additionalNotes}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-gradient-to-r from-pink-400 to-purple-400 text-white font-semibold rounded-lg hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Generating..." : i18n.generate}
          </button>
        </>
      )}
    </form>
  )
}

export default DuplicateForm
