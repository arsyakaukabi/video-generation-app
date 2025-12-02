"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { i18n } from "../../lib/i18n";
import { createBasicVideo } from "../../lib/api";
function BasicForm() {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        productName: "",
        description: "",
        aiModel: "sora-2",
        generationType: "text-to-video",
        duration: 10,
        resolution: "1080p",
        aspectRatio: "16:9",
    });
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await createBasicVideo(formData);
            alert("Video generation started!");
            setFormData({
                productName: "",
                description: "",
                aiModel: "sora-2",
                generationType: "text-to-video",
                duration: 10,
                resolution: "1080p",
                aspectRatio: "16:9",
            });
        }
        catch (error) {
            alert("Failed to create video");
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.productName }), _jsx("input", { type: "text", name: "productName", value: formData.productName, onChange: handleChange, placeholder: "e.g., Glowkids", className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500", required: true })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.describeVideo }), _jsx("textarea", { name: "description", value: formData.description, onChange: handleChange, placeholder: "Deskripsikan video yang ingin dibuat...", rows: 4, className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500", required: true })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.selectAIModel }), _jsxs("select", { name: "aiModel", value: formData.aiModel, onChange: handleChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500", children: [_jsx("option", { value: "sora-2", children: "Sora 2 \u2013 1080p" }), _jsx("option", { value: "sora-1", children: "Sora 1 \u2013 720p" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.generationType }), _jsxs("div", { className: "flex gap-4", children: [_jsxs("label", { className: "flex items-center", children: [_jsx("input", { type: "radio", name: "generationType", value: "text-to-video", checked: formData.generationType === "text-to-video", onChange: handleChange, className: "mr-2" }), i18n.textToVideo] }), _jsxs("label", { className: "flex items-center", children: [_jsx("input", { type: "radio", name: "generationType", value: "image-to-video", checked: formData.generationType === "image-to-video", onChange: handleChange, className: "mr-2" }), i18n.imageToVideo] })] })] }), _jsxs("div", { className: "grid grid-cols-3 gap-4", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.videoDuration }), _jsxs("select", { name: "duration", value: formData.duration, onChange: handleChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500", children: [_jsx("option", { value: 5, children: "5s" }), _jsx("option", { value: 10, children: "10s" }), _jsx("option", { value: 15, children: "15s" }), _jsx("option", { value: 30, children: "30s" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.resolution }), _jsxs("select", { name: "resolution", value: formData.resolution, onChange: handleChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500", children: [_jsx("option", { value: "720p", children: "720p" }), _jsx("option", { value: "1080p", children: "1080p" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.aspectRatio }), _jsxs("select", { name: "aspectRatio", value: formData.aspectRatio, onChange: handleChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500", children: [_jsx("option", { value: "9:16", children: "9:16" }), _jsx("option", { value: "1:1", children: "1:1" }), _jsx("option", { value: "16:9", children: "16:9" })] })] })] }), _jsx("button", { type: "submit", disabled: loading, className: "w-full px-6 py-3 bg-gradient-to-r from-pink-400 to-purple-400 text-white font-semibold rounded-lg hover:opacity-90 transition disabled:opacity-50", children: loading ? "Generating..." : i18n.generate })] }));
}
export default BasicForm;
