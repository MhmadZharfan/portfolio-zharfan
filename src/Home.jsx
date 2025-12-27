import { useState } from 'react'
import { Link } from 'react-router-dom'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 w-full bg-white shadow-sm z-50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-600">Portfolio Zharfan.</h1>
          <ul className="flex space-x-6 text-sm font-medium">
            <li><a href="#home" className="hover:text-blue-600">Home</a></li>
            <li><a href="#projects" className="hover:text-blue-600">Projects</a></li>
            <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="pt-32 pb-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-extrabold mb-4 text-gray-900">
            Hi, Saya <span className="text-blue-600">Muhammad Zharfan Khalisindra</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Ex-ICT Infrastructure Intern at PT Komatsu Undercarriage Indonesia | Undergraduate Multimedia & Network Engineering Student at Jakarta State Polytechnic
          </p>
          <a href="#contact" className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition">
            Hubungi Saya
          </a>
        </div>
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h3 className="text-3xl font-bold mb-10 text-center">Project Terbaru</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Project Card 1 */}
            <div className="border rounded-xl overflow-hidden shadow-md hover:shadow-lg transition">
            <img 
                src="/images/lokatani.jpg" 
                alt="Fan Tech Lokatani" 
                className="w-full h-49 object-cover" 
              />
              <div className="p-6">
                <h4 className="font-bold text-xl mb-2">Fan Tech Lokatani</h4>
                <p className="text-gray-600 mb-4">Perangkat berbasis Internet of Things (IoT) untuk otomatisasi pengendalian dan pemantauan kipas, yang terintegrasi dengan aplikasi Android guna membantu petani dalam menjaga kesuburan tanaman sayuran.</p>
                <Link to="/project-1" className="text-blue-600 font-medium hover:underline">
  Lihat Detail →
</Link>
              </div>
            </div>

            {/* Project Card 2 */}
            <div className="border rounded-xl overflow-hidden shadow-md hover:shadow-lg transition">
                <img 
                src="/images/forging.jpg" 
                alt="forging" 
                className="w-full h-49 object-cover" 
              />
              <div className="p-6">
                <h4 className="font-bold text-xl mb-2">Sistem Monitoring Mesin Forging (Anyang 160kJ) Berbasis 
Platform IoT</h4>
                <p className="text-gray-600 mb-4">Sistem monitoring untuk mencatat jumlah output produk dan status mesin hammer serta trimming secara otomatis dan real-time menggunakan teknologi Internet of Things (IoT)..</p>
               <Link to="/company-profile" className="text-blue-600 font-medium hover:underline">
    Lihat Detail →
  </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
<section id="contact" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6 text-gray-900">Hubungi Saya</h3>
          <p className="text-gray-600 mb-10">
            Tertarik untuk kolaborasi? Berikut detail kontak saya:
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {/* 1. EMAIL */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition">
              <h4 className="text-lg font-bold text-gray-800 mb-2">📧 Email</h4>
              <p className="text-gray-600 font-medium select-all">mhmadzharfan@gmail.com</p>
            </div>

            {/* 2. LINKEDIN */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition">
              <h4 className="text-lg font-bold text-gray-800 mb-2">🔗 LinkedIn</h4>
              <p className="text-gray-600 font-medium select-all">linkedin.com/in/muhammad-zharfan-khalisindra</p>
            </div>

            {/* 3. WHATSAPP */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition">
              <h4 className="text-lg font-bold text-gray-800 mb-2">💬 WhatsApp</h4>
              <p className="text-gray-600 font-medium select-all">0895-3781-20406</p>
            </div>
          </div>
        </div>
      </section>
      {/* --- FOOTER --- */}
      <footer className="bg-gray-900 text-white py-8 text-center">
        <p>&copy; 2025 Portfolio Zharfan. Built with Firebase.</p>
      </footer>
    </div>
  )
}

export default App