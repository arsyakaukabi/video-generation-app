import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "react-router";
function NotFound() {
    return (_jsxs("div", { className: "flex flex-col items-center justify-center h-full", children: [_jsx("h1", { className: "text-4xl font-bold mb-4", children: "404" }), _jsx("p", { className: "text-gray-600 mb-6", children: "Halaman tidak ditemukan" }), _jsx(Link, { to: "/", className: "px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600", children: "Kembali ke Beranda" })] }));
}
export default NotFound;
