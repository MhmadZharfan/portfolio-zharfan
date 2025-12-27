import { Routes, Route } from 'react-router-dom'
import Home from './Home'
import ProjectDetail from './ProjectDetail' // Ini buat yang Toko Online (Template umum)
import CompanyProfile from './CompanyProfile' // <--- 1. IMPORT INI

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      
      {/* Route buat Toko Online (pakai template umum) */}
      <Route path="/project-1" element={<ProjectDetail />} />

      {/* Route KHUSUS buat Company Profile (Manual) */}
      <Route path="/company-profile" element={<CompanyProfile />} />
    </Routes>
  )
}

export default App