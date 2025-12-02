"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { i18n } from "../../lib/i18n";
import { createStoryboardVideo } from "../../lib/api";
function StoryboardForm() {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        productName: "",
        globalVisualStyle: "",
        musicVibe: "",
        aspectRatio: "9:16",
        scenes: [],
    });
    const [newScene, setNewScene] = useState({
        title: "",
        description: "",
        duration: 5,
        focusShot: "",
    });
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
    const handleNewSceneChange = (e) => {
        setNewScene({
            ...newScene,
            [e.target.name]: e.target.type === "number" ? Number.parseInt(e.target.value) : e.target.value,
        });
    };
    const addScene = () => {
        if (newScene.description.trim()) {
            setFormData({
                ...formData,
                scenes: [...formData.scenes, newScene],
            });
            setNewScene({ title: "", description: "", duration: 5, focusShot: "" });
        }
    };
    const removeScene = (index) => {
        setFormData({
            ...formData,
            scenes: formData.scenes.filter((_, i) => i !== index),
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await createStoryboardVideo({
                ...formData,
                durationSeconds: formData.scenes.reduce((sum, s) => sum + s.duration, 0),
            });
            alert("Storyboard video generation started!");
        }
        catch (error) {
            alert("Failed to create video");
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.productName }), _jsx("input", { type: "text", name: "productName", value: formData.productName, onChange: handleChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg", required: true })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.globalVisualStyle }), _jsx("input", { type: "text", name: "globalVisualStyle", value: formData.globalVisualStyle, onChange: handleChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.musicVibe }), _jsx("input", { type: "text", name: "musicVibe", value: formData.musicVibe, onChange: handleChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg" })] })] }), _jsxs("div", { children: [_jsx("h3", { className: "text-lg font-semibold text-gray-800 mb-4", children: i18n.scenes }), _jsx("div", { className: "space-y-3 mb-6 bg-gray-50 p-4 rounded-lg", children: formData.scenes.map((scene, idx) => (_jsxs("div", { className: "bg-white p-4 rounded-lg border border-gray-200 flex justify-between items-start", children: [_jsxs("div", { className: "flex-1", children: [_jsx("p", { className: "font-medium text-gray-800", children: scene.title || `Scene ${idx + 1}` }), _jsx("p", { className: "text-sm text-gray-600", children: scene.description }), _jsxs("p", { className: "text-xs text-gray-500 mt-2", children: [scene.duration, "s \u2022 ", scene.focusShot] })] }), _jsx("button", { type: "button", onClick: () => removeScene(idx), className: "ml-4 text-red-500 hover:text-red-700 font-medium text-sm", children: i18n.removeScene })] }, idx))) }), _jsxs("div", { className: "bg-gray-50 p-4 rounded-lg space-y-3", children: [_jsx("input", { type: "text", name: "title", placeholder: i18n.sceneTitle, value: newScene.title, onChange: handleNewSceneChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg" }), _jsx("textarea", { name: "description", placeholder: i18n.sceneDescription, value: newScene.description, onChange: handleNewSceneChange, rows: 3, className: "w-full px-4 py-2 border border-gray-300 rounded-lg" }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsx("input", { type: "number", name: "duration", placeholder: i18n.sceneDuration, value: newScene.duration, onChange: handleNewSceneChange, min: 1, className: "w-full px-4 py-2 border border-gray-300 rounded-lg" }), _jsx("input", { type: "text", name: "focusShot", placeholder: i18n.focusShot, value: newScene.focusShot, onChange: handleNewSceneChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg" })] }), _jsx("button", { type: "button", onClick: addScene, className: "w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600", children: i18n.addScene })] })] }), _jsx("button", { type: "submit", disabled: loading || formData.scenes.length === 0, className: "w-full px-6 py-3 bg-gradient-to-r from-pink-400 to-purple-400 text-white font-semibold rounded-lg hover:opacity-90 transition disabled:opacity-50", children: loading ? "Generating..." : i18n.generate })] }));
}
export default StoryboardForm;
