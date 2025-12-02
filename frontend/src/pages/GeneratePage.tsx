"use client"

import { useState } from "react"
import { i18n } from "../lib/i18n"
import BasicForm from "../components/forms/BasicForm"
import ProForm from "../components/forms/ProForm"
import StoryboardForm from "../components/forms/StoryboardForm"
import DuplicateForm from "../components/forms/DuplicateForm"

function GeneratePage() {
  const [activeTab, setActiveTab] = useState<"basic" | "pro" | "storyboard" | "duplicate">("basic")

  return (
    <div className="flex h-full">
      {/* Left: Form Panel */}
      <div className="w-1/2 border-r border-gray-200 overflow-auto p-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("basic")}
            className={`pb-3 px-1 font-medium ${activeTab === "basic" ? "border-b-2 border-pink-500 text-pink-500" : "text-gray-500"}`}
          >
            {i18n.modeBasic}
          </button>
          <button
            onClick={() => setActiveTab("pro")}
            className={`pb-3 px-1 font-medium ${activeTab === "pro" ? "border-b-2 border-pink-500 text-pink-500" : "text-gray-500"}`}
          >
            {i18n.modePro}
          </button>
          <button
            onClick={() => setActiveTab("storyboard")}
            className={`pb-3 px-1 font-medium ${activeTab === "storyboard" ? "border-b-2 border-pink-500 text-pink-500" : "text-gray-500"}`}
          >
            {i18n.modeStoryboard}
          </button>
          <button
            onClick={() => setActiveTab("duplicate")}
            className={`pb-3 px-1 font-medium ${activeTab === "duplicate" ? "border-b-2 border-pink-500 text-pink-500" : "text-gray-500"}`}
          >
            {i18n.modeDuplicate}
          </button>
        </div>

        {/* Form Content */}
        <div className="mt-6">
          {activeTab === "basic" && <BasicForm />}
          {activeTab === "pro" && <ProForm />}
          {activeTab === "storyboard" && <StoryboardForm />}
          {activeTab === "duplicate" && <DuplicateForm />}
        </div>
      </div>

      {/* Right: Preview Panel */}
      <div className="w-1/2 bg-gray-100 p-8 flex flex-col items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🎬</div>
          <p className="text-gray-500">{i18n.noVideosYet}</p>
        </div>
      </div>
    </div>
  )
}

export default GeneratePage
