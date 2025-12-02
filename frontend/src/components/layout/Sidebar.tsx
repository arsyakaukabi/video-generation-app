import { Link } from "react-router"
import { i18n } from "../../lib/i18n"

function Sidebar() {
  return (
    <aside className="w-56 bg-white border-r border-gray-200 shadow-sm">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-pink-500">WAODI</h1>
      </div>

      <nav className="mt-8 space-y-2 px-3">
        <Link to="/" className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700">
          <span>🎬</span>
          <span>{i18n.generateVideo}</span>
        </Link>
        <Link to="/history" className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700">
          <span>📹</span>
          <span>{i18n.videoHistory}</span>
        </Link>
      </nav>

      <div className="mt-12 px-3">
        <button className="w-full px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition">
          Sign Out
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
