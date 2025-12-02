"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import useSWR from "swr";
import { i18n } from "../lib/i18n";
import { listVideos } from "../lib/api";
import VideoCard from "../components/video/VideoCard";
function HistoryPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const { data: result, isLoading, error, } = useSWR(`/videos?search=${searchTerm}`, () => listVideos({ search: searchTerm }));
    return (_jsxs("div", { className: "p-8 max-w-6xl mx-auto", children: [_jsx("h1", { className: "text-3xl font-bold mb-2", children: i18n.videoHistoryTitle }), _jsx("p", { className: "text-pink-500 mb-6", children: i18n.videoHistorySubtitle }), _jsx("div", { className: "mb-8", children: _jsx("input", { type: "text", placeholder: i18n.searchByProductName, value: searchTerm, onChange: (e) => setSearchTerm(e.target.value), className: "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500" }) }), _jsxs("div", { className: "space-y-4", children: [isLoading && _jsxs("p", { className: "text-gray-500", children: [i18n.processing, "..."] }), error && _jsx("p", { className: "text-red-500", children: i18n.errorGenerating }), result?.data && result.data.length > 0 ? (result.data.map((video) => _jsx(VideoCard, { video: video }, video.id))) : (_jsx("p", { className: "text-gray-500", children: i18n.noVideosYet }))] })] }));
}
export default HistoryPage;
