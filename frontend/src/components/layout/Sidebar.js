import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "react-router";
import { i18n } from "../../lib/i18n";
function Sidebar() {
    return (_jsxs("aside", { className: "w-56 bg-white border-r border-gray-200 shadow-sm", children: [_jsx("div", { className: "p-6", children: _jsx("h1", { className: "text-2xl font-bold text-pink-500", children: "WAODI" }) }), _jsxs("nav", { className: "mt-8 space-y-2 px-3", children: [_jsxs(Link, { to: "/", className: "flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700", children: [_jsx("span", { children: "\uD83C\uDFAC" }), _jsx("span", { children: i18n.generateVideo })] }), _jsxs(Link, { to: "/history", className: "flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700", children: [_jsx("span", { children: "\uD83D\uDCF9" }), _jsx("span", { children: i18n.videoHistory })] })] }), _jsx("div", { className: "mt-12 px-3", children: _jsx("button", { className: "w-full px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition", children: "Sign Out" }) })] }));
}
export default Sidebar;
