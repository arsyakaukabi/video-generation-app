"use client"

import type React from "react"
import { useState } from "react"
import { i18n } from "../../lib/i18n"
import { createStoryboardVideo } from "../../lib/api"
import type { Scene } from "waodi-shared"

function StoryboardForm() {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    productName: "",
    globalVisualStyle: "",
    musicVibe: "",
    aspectRatio: "9:16" as "9:16" | "1:1" | "16:9",
    scenes: [] as Scene[],
  })

  const [newScene, setNewScene] = useState({
    title: "",
    description: "",
    duration: 5,
    focusShot: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleNewSceneChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setNewScene({
      ...newScene,
      [e.target.name]: e.target.type === "number" ? Number.parseInt(e.target.value) : e.target.value,
    })
  }

  const addScene = () => {
    if (newScene.description.trim()) {
      setFormData({
        ...formData,
        scenes: [...formData.scenes, newScene],
      })
      setNewScene({ title: "", description: "", duration: 5, focusShot: "" })
    }
  }

  const removeScene = (index: number) => {
    setFormData({
      ...formData,
      scenes: formData.scenes.filter((_, i) => i !== index),
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await createStoryboardVideo({
        ...formData,
        durationSeconds: formData.scenes.reduce((sum, s) => sum + s.duration, 0),
      })
      alert("Storyboard video generation started!")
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

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.globalVisualStyle}</label>
          <input
            type="text"
            name="globalVisualStyle"
            value={formData.globalVisualStyle}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">{i18n.musicVibe}</label>
          <input
            type="text"
            name="musicVibe"
            value={formData.musicVibe}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>
      </div>

      {/* Scenes */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{i18n.scenes}</h3>
        <div className="space-y-3 mb-6 bg-gray-50 p-4 rounded-lg">
          {formData.scenes.map((scene, idx) => (
            <div key={idx} className="bg-white p-4 rounded-lg border border-gray-200 flex justify-between items-start">
              <div className="flex-1">
                <p className="font-medium text-gray-800">{scene.title || `Scene ${idx + 1}`}</p>
                <p className="text-sm text-gray-600">{scene.description}</p>
                <p className="text-xs text-gray-500 mt-2">
                  {scene.duration}s • {scene.focusShot}
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeScene(idx)}
                className="ml-4 text-red-500 hover:text-red-700 font-medium text-sm"
              >
                {i18n.removeScene}
              </button>
            </div>
          ))}
        </div>

        {/* Add New Scene */}
        <div className="bg-gray-50 p-4 rounded-lg space-y-3">
          <input
            type="text"
            name="title"
            placeholder={i18n.sceneTitle}
            value={newScene.title}
            onChange={handleNewSceneChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
          <textarea
            name="description"
            placeholder={i18n.sceneDescription}
            value={newScene.description}
            onChange={handleNewSceneChange}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              name="duration"
              placeholder={i18n.sceneDuration}
              value={newScene.duration}
              onChange={handleNewSceneChange}
              min={1}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
            <input
              type="text"
              name="focusShot"
              placeholder={i18n.focusShot}
              value={newScene.focusShot}
              onChange={handleNewSceneChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>
          <button
            type="button"
            onClick={addScene}
            className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            {i18n.addScene}
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading || formData.scenes.length === 0}
        className="w-full px-6 py-3 bg-gradient-to-r from-pink-400 to-purple-400 text-white font-semibold rounded-lg hover:opacity-90 transition disabled:opacity-50"
      >
        {loading ? "Generating..." : i18n.generate}
      </button>
    </form>
  )
}

export default StoryboardForm
