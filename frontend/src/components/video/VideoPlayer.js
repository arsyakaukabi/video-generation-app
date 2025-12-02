"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
function VideoPlayer({ videoUrl, onClose }) {
    return (_jsx("div", { className: "fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50", children: _jsxs("div", { className: "relative w-full max-w-4xl", children: [_jsx("button", { onClick: onClose, className: "absolute top-4 right-4 text-white hover:text-gray-300 text-2xl", children: "\u2715" }), _jsx("video", { src: videoUrl, controls: true, className: "w-full rounded-lg", autoPlay: true })] }) }));
}
export default VideoPlayer;
