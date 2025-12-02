import { Link } from "react-router"

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h1 className="text-4xl font-bold mb-4">404</h1>
      <p className="text-gray-600 mb-6">Halaman tidak ditemukan</p>
      <Link to="/" className="px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600">
        Kembali ke Beranda
      </Link>
    </div>
  )
}

export default NotFound
