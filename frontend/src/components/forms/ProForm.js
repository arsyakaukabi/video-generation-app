"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { i18n } from "../../lib/i18n";
import { createProVideo } from "../../lib/api";
function ProForm() {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        productName: "",
        description: "",
        aiModel: "sora-2",
        generationType: "text-to-video",
        duration: 10,
        resolution: "1080p",
        aspectRatio: "9:16",
        videoType: "organik",
        modelGender: "wanita",
        modelAge: "6-10-tahun",
        hijab: "tidak-pakai",
        focusArea: "wajah",
        beforeAfter: false,
        productCategory: "bodycare",
        videoStyle: "elegant-luxury",
        salesApproach: "soft-selling",
        dominantColor: "#FF5733",
    });
    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData({
            ...formData,
            [name]: type === "checkbox" ? e.target.checked : value,
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await createProVideo(formData);
            alert("Pro video generation started!");
        }
        catch (error) {
            alert("Failed to create video");
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.productName }), _jsx("input", { type: "text", name: "productName", value: formData.productName, onChange: handleChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg", required: true })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.describeVideo }), _jsx("textarea", { name: "description", value: formData.description, onChange: handleChange, rows: 4, className: "w-full px-4 py-2 border border-gray-300 rounded-lg", required: true })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.videoType }), _jsxs("div", { className: "flex gap-4", children: [_jsxs("label", { className: "flex items-center", children: [_jsx("input", { type: "radio", name: "videoType", value: "organik", checked: formData.videoType === "organik", onChange: handleChange, className: "mr-2" }), i18n.organic] }), _jsxs("label", { className: "flex items-center", children: [_jsx("input", { type: "radio", name: "videoType", value: "ads", checked: formData.videoType === "ads", onChange: handleChange, className: "mr-2" }), i18n.ads] })] })] }), _jsxs("div", { className: "grid grid-cols-3 gap-4", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.modelGender }), _jsxs("select", { name: "modelGender", value: formData.modelGender, onChange: handleChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg", children: [_jsx("option", { value: "wanita", children: i18n.female }), _jsx("option", { value: "pria", children: i18n.male })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.modelAge }), _jsxs("select", { name: "modelAge", value: formData.modelAge, onChange: handleChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg", children: [_jsx("option", { value: "6-10-tahun", children: "6-10 tahun" }), _jsx("option", { value: "dewasa-muda", children: "Dewasa muda" }), _jsx("option", { value: "dewasa", children: "Dewasa" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.focusBodyArea }), _jsxs("select", { name: "focusArea", value: formData.focusArea, onChange: handleChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg", children: [_jsx("option", { value: "wajah", children: "Wajah" }), _jsx("option", { value: "tangan", children: "Tangan" }), _jsx("option", { value: "leher", children: "Leher" })] })] })] }), _jsx("div", { children: _jsxs("label", { className: "flex items-center gap-2", children: [_jsx("input", { type: "checkbox", name: "beforeAfter", checked: formData.beforeAfter, onChange: handleChange, className: "w-4 h-4" }), _jsx("span", { className: "text-sm font-medium text-gray-700", children: i18n.beforeAfter })] }) }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.hijab }), _jsxs("div", { className: "flex gap-4", children: [_jsxs("label", { className: "flex items-center", children: [_jsx("input", { type: "radio", name: "hijab", value: "pakai", checked: formData.hijab === "pakai", onChange: handleChange, className: "mr-2" }), i18n.wearHijab] }), _jsxs("label", { className: "flex items-center", children: [_jsx("input", { type: "radio", name: "hijab", value: "tidak-pakai", checked: formData.hijab === "tidak-pakai", onChange: handleChange, className: "mr-2" }), i18n.noHijab] })] })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.productCategory }), _jsxs("select", { name: "productCategory", value: formData.productCategory, onChange: handleChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg", children: [_jsx("option", { value: "bodycare", children: "Bodycare" }), _jsx("option", { value: "skincare", children: "Skincare" }), _jsx("option", { value: "makeup", children: "Makeup" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.videoStyle }), _jsxs("select", { name: "videoStyle", value: formData.videoStyle, onChange: handleChange, className: "w-full px-4 py-2 border border-gray-300 rounded-lg", children: [_jsx("option", { value: "elegant-luxury", children: "Elegant & Luxury" }), _jsx("option", { value: "fun", children: "Fun" }), _jsx("option", { value: "casual", children: "Casual" })] })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.salesApproach }), _jsxs("div", { className: "flex gap-4", children: [_jsxs("label", { className: "flex items-center", children: [_jsx("input", { type: "radio", name: "salesApproach", value: "soft-selling", checked: formData.salesApproach === "soft-selling", onChange: handleChange, className: "mr-2" }), i18n.softSelling] }), _jsxs("label", { className: "flex items-center", children: [_jsx("input", { type: "radio", name: "salesApproach", value: "hard-selling", checked: formData.salesApproach === "hard-selling", onChange: handleChange, className: "mr-2" }), i18n.hardSelling] })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: i18n.dominantColor }), _jsx("input", { type: "color", name: "dominantColor", value: formData.dominantColor, onChange: handleChange, className: "w-12 h-10 border border-gray-300 rounded-lg" })] }), _jsx("button", { type: "submit", disabled: loading, className: "w-full px-6 py-3 bg-gradient-to-r from-pink-400 to-purple-400 text-white font-semibold rounded-lg hover:opacity-90 transition disabled:opacity-50", children: loading ? "Generating..." : i18n.generate })] }));
}
export default ProForm;
