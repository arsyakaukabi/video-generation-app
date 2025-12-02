import { Routes, Route } from "react-router"
import Layout from "./components/layout/Layout"
import GeneratePage from "./pages/GeneratePage"
import HistoryPage from "./pages/HistoryPage"
import NotFound from "./pages/NotFound"

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<GeneratePage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}

export default App
