"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { i18n } from "../lib/i18n";
import BasicForm from "../components/forms/BasicForm";
import ProForm from "../components/forms/ProForm";
import StoryboardForm from "../components/forms/StoryboardForm";
import DuplicateForm from "../components/forms/DuplicateForm";
function GeneratePage() {
    const [activeTab, setActiveTab] = useState("basic");
    return (_jsxs("div", { className: "flex h-full", children: [_jsxs("div", { className: "w-1/2 border-r border-gray-200 overflow-auto p-8", children: [_jsxs("div", { className: "flex gap-4 mb-8 border-b border-gray-200", children: [_jsx("button", { onClick: () => setActiveTab("basic"), className: `pb-3 px-1 font-medium ${activeTab === "basic" ? "border-b-2 border-pink-500 text-pink-500" : "text-gray-500"}`, children: i18n.modeBasic }), _jsx("button", { onClick: () => setActiveTab("pro"), className: `pb-3 px-1 font-medium ${activeTab === "pro" ? "border-b-2 border-pink-500 text-pink-500" : "text-gray-500"}`, children: i18n.modePro }), _jsx("button", { onClick: () => setActiveTab("storyboard"), className: `pb-3 px-1 font-medium ${activeTab === "storyboard" ? "border-b-2 border-pink-500 text-pink-500" : "text-gray-500"}`, children: i18n.modeStoryboard }), _jsx("button", { onClick: () => setActiveTab("duplicate"), className: `pb-3 px-1 font-medium ${activeTab === "duplicate" ? "border-b-2 border-pink-500 text-pink-500" : "text-gray-500"}`, children: i18n.modeDuplicate })] }), _jsxs("div", { className: "mt-6", children: [activeTab === "basic" && _jsx(BasicForm, {}), activeTab === "pro" && _jsx(ProForm, {}), activeTab === "storyboard" && _jsx(StoryboardForm, {}), activeTab === "duplicate" && _jsx(DuplicateForm, {})] })] }), _jsx("div", { className: "w-1/2 bg-gray-100 p-8 flex flex-col items-center justify-center", children: _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "text-6xl mb-4", children: "\uD83C\uDFAC" }), _jsx("p", { className: "text-gray-500", children: i18n.noVideosYet })] }) })] }));
}
export default GeneratePage;
