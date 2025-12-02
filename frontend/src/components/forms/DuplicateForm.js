"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { i18n } from "../../lib/i18n";
import { createDuplicateVideo, analyzeReferenceVideo } from "../../lib/api";
function DuplicateForm() {
    const [loading, setLoading] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [analysis, setAnalysis] = useState(null);
    const [formData, setFormData] = useState({
        productName: "",
        analysisLanguage: "id",
        finalDescription: "",
        targetDuration: 10,
        additionalNotes: "",
    });
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };
    const handleAnalyze = async () => {
        setAnalyzing(true);
        try {
            const result = await analyzeReferenceVideo(formData.analysisLanguage);
            setAnalysis(result.analysis);
        }
        catch (error) {
            alert("Failed to analyze video");
        }
        finally {
            setAnalyzing(false);
        }
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await createDuplicateVideo(formData);
            alert("Duplicate video generation started!");
        }
        catch (error) {
            alert("Failed to create video");
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.productName }), _jsx("input", { type: "text", name: "productName", value: formData.productName, onChange: handleChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg", required: true })] }), !analysis ? (_jsxs(_Fragment, { children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.uploadReferenceVideo }), _jsx("div", { className: "border-2 border-dashed border-gray-300 rounded-lg p-8 text-center", children: _jsx("p", { className: "text-gray-500", children: "Klik untuk upload video" }) })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.analysisLanguage }), _jsxs("div", { className: "flex gap-4", children: [_jsx("button", { type: "button", onClick: () => setFormData({ ...formData, analysisLanguage: "id" }), className: `flex-1 px-4 py-2 rounded-lg border ${formData.analysisLanguage === "id" ? "border-pink-500 bg-pink-50 text-pink-500" : "border-gray-300"}`, children: "\uD83C\uDDEE\uD83C\uDDE9 Indonesia" }), _jsx("button", { type: "button", onClick: () => setFormData({ ...formData, analysisLanguage: "en" }), className: `flex-1 px-4 py-2 rounded-lg border ${formData.analysisLanguage === "en" ? "border-pink-500 bg-pink-50 text-pink-500" : "border-gray-300"}`, children: "\uD83C\uDDEC\uD83C\uDDE7 English" })] })] }), _jsx("button", { type: "button", onClick: handleAnalyze, disabled: analyzing, className: "w-full px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition disabled:opacity-50", children: analyzing ? "Analyzing..." : i18n.analyzeVideo })] })) : (_jsxs(_Fragment, { children: [_jsxs("div", { className: "bg-blue-50 p-4 rounded-lg", children: [_jsx("h3", { className: "font-medium text-blue-900 mb-2", children: "Hasil Analisis" }), _jsxs("div", { className: "space-y-2 text-sm text-blue-800", children: [_jsxs("p", { children: [_jsx("strong", { children: "Scenes:" }), " ", analysis.scenes.map((s) => s.name).join(", ")] }), _jsxs("p", { children: [_jsx("strong", { children: "Style:" }), " ", analysis.styleNotes] }), _jsxs("p", { children: [_jsx("strong", { children: "Pacing:" }), " ", analysis.pacing] })] }), _jsx("button", { type: "button", onClick: () => setAnalysis(null), className: "mt-3 text-sm text-blue-600 hover:text-blue-800 font-medium", children: "\u2190 Upload video baru" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.finalDescription }), _jsx("textarea", { name: "finalDescription", value: formData.finalDescription, onChange: handleChange, rows: 4, className: "w-full px-4 py-2 border border-gray-300 rounded-lg", placeholder: "Sesuaikan deskripsi video..." })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Target Duration" }), _jsx("input", { type: "number", name: "targetDuration", value: formData.targetDuration, onChange: handleChange, min: 5, className: "w-full px-4 py-2 border border-gray-300 rounded-lg" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.additionalNotes }), _jsx("input", { type: "text", name: "additionalNotes", value: formData.additionalNotes, onChange: handleChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg" })] })] }), _jsx("button", { type: "submit", disabled: loading, className: "w-full px-6 py-3 bg-gradient-to-r from-pink-400 to-purple-400 text-white font-semibold rounded-lg hover:opacity-90 transition disabled:opacity-50", children: loading ? "Generating..." : i18n.generate })] }))] }));
}
export default DuplicateForm;
