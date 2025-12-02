import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { i18n } from "../../lib/i18n";
function VideoCard({ video }) {
    const getModeLabel = (mode) => {
        switch (mode) {
            case "basic":
                return i18n.modeBasic;
            case "pro":
                return i18n.modePro;
            case "storyboard":
                return i18n.modeStoryboard;
            case "duplicate":
                return i18n.modeDuplicate;
            default:
                return mode;
        }
    };
    const getStatusLabel = (status) => {
        switch (status) {
            case "processing":
                return i18n.processing;
            case "succeeded":
                return i18n.succeeded;
            case "failed":
                return i18n.failed;
            default:
                return status;
        }
    };
    const getStatusColor = (status) => {
        switch (status) {
            case "processing":
                return "bg-yellow-100 text-yellow-800";
            case "succeeded":
                return "bg-green-100 text-green-800";
            case "failed":
                return "bg-red-100 text-red-800";
            default:
                return "";
        }
    };
    return (_jsxs("div", { className: "bg-white border border-gray-200 rounded-lg p-4 flex gap-4", children: [video.thumbnailUrl ? (_jsx("img", { src: video.thumbnailUrl || "/placeholder.svg", alt: video.productName, className: "w-24 h-24 rounded-lg object-cover" })) : (_jsx("div", { className: "w-24 h-24 rounded-lg bg-gray-200 flex items-center justify-center text-gray-400", children: "\uD83C\uDFAC" })), _jsxs("div", { className: "flex-1", children: [_jsxs("div", { className: "flex items-start justify-between", children: [_jsxs("div", { children: [_jsx("h3", { className: "font-semibold text-gray-800", children: video.productName }), _jsx("p", { className: "text-sm text-gray-600 mt-1 line-clamp-2", children: video.description })] }), _jsx("span", { className: `px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusColor(video.status)}`, children: getStatusLabel(video.status) })] }), _jsxs("div", { className: "mt-3 flex items-center gap-4 text-sm text-gray-600", children: [_jsxs("span", { children: ["\uD83D\uDCC5 ", new Date(video.createdAt).toLocaleDateString("id-ID")] }), _jsxs("span", { children: ["\u23F1\uFE0F ", video.durationSeconds, "s"] }), _jsxs("span", { children: ["\uD83D\uDCD0 ", video.aspectRatio] }), _jsx("span", { className: "ml-auto text-xs bg-pink-100 text-pink-700 px-2 py-1 rounded", children: getModeLabel(video.mode) })] })] }), _jsxs("div", { className: "flex gap-2", children: [_jsxs("button", { className: "px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm font-medium transition", children: ["\u25B6 ", i18n.watch] }), _jsxs("button", { className: "px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 text-sm font-medium transition", children: ["\u2B07 ", i18n.download] })] })] }));
}
export default VideoCard;
