import { useState } from 'react' // 👈 WAJIB IMPORT INI
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react' // Opsional: Kalau mau icon panah bagus (install lucide-react), kalo gak pake text "<" ">" aja

function ProjectDetail() {
  
  // 1. DAFTAR GAMBAR YANG MAU DI-SLIDE
  const slides = [
    "/images/iotkui.jpg",   // Gambar 1
    "/images/nodered.jpg", // Gambar 2 (Siapin filenya!)
    "/images/kode.jpg", // Gambar 3 (Siapin filenya!)
  ];

  // 2. STATE BUAT NYIMPEN POSISI GAMBAR SEKARANG
  const [currentIndex, setCurrentIndex] = useState(0);

  // 3. FUNGSI TOMBOL PREV (MUNDUR)
  const prevSlide = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  // 4. FUNGSI TOMBOL NEXT (MAJU)
  const nextSlide = () => {
    const isLastSlide = currentIndex === slides.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Navbar Simple */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="text-xl font-bold text-blue-600">Portfolio.</Link>
          <Link to="/" className="text-sm font-medium hover:text-blue-600">← Kembali ke Home</Link>
        </div>
      </nav>

      {/* Content Project */}
      <div className="pt-32 pb-20 px-4 max-w-4xl mx-auto">
        <span className="text-blue-600 font-bold tracking-wide uppercase text-sm">IoT Engineer</span>
        <h1 className="text-4xl md:text-5xl font-extrabold mt-2 mb-6 text-gray-900">Sistem Monitoring Mesin Forging (Anyang 160kJ) Berbasis 
Platform IoT</h1>
        
        {/* --- AREA SLIDER --- */}
        <div className="relative w-full h-64 md:h-[500px] mb-10 group">
            
            {/* GAMBARNYA */}
            <div 
                style={{ backgroundImage: `url(${slides[currentIndex]})` }} 
                className="w-full h-full rounded-xl bg-center bg-cover duration-500 shadow-lg border border-gray-100"
            ></div>

            {/* TOMBOL KIRI (PREV) */}
            <div className="absolute top-[50%] -translate-y-[-50%] left-5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer hover:bg-black/50 transition">
                <button onClick={prevSlide} className="font-bold">❮</button> 
            </div>

            {/* TOMBOL KANAN (NEXT) */}
            <div className="absolute top-[50%] -translate-y-[-50%] right-5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer hover:bg-black/50 transition">
                <button onClick={nextSlide} className="font-bold">❯</button>
            </div>

            {/* INDIKATOR DOTS (TITIK-TITIK DI BAWAH) */}
            <div className='flex justify-center py-2 gap-2 mt-2'>
                {slides.map((slide, slideIndex) => (
                    <div
                        key={slideIndex}
                        onClick={() => setCurrentIndex(slideIndex)}
                        className={`text-2xl cursor-pointer ${slideIndex === currentIndex ? 'text-blue-600' : 'text-gray-300'}`}
                    >
                        •
                    </div>
                ))}
            </div>
        </div>
        {/* --- END AREA SLIDER --- */}

        {/* Deskripsi */}
        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Tentang Project</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Membangun sebuah sistem monitoring berbasis Internet of Things (IoT) yang dirancang untuk melakukan pencatatan secara otomatis terhadap jumlah output produk serta status operasional mesin hammer dan mesin trimming secara real-time. Sistem ini memungkinkan proses pemantauan kondisi mesin, seperti status aktif, siaga, maupun tidak beroperasi, serta perhitungan hasil produksi dilakukan secara akurat dan berkelanjutan tanpa memerlukan pencatatan manual. Dengan adanya integrasi teknologi IoT, data yang diperoleh dari mesin akan dikirim dan disimpan ke dalam sistem secara langsung sehingga dapat diakses secara cepat untuk keperluan analisis kinerja mesin, efisiensi produksi, dan pengambilan keputusan di lingkungan industri.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Saya membuat rancangan perangkatnya dan integrasi sensor dengan mikrokontroler, juga integrasi mikrokontroler dengan database. 
            </p>
          </div>

          {/* Sidebar Info */}
          <div className="bg-gray-50 p-6 rounded-xl h-fit">
            <h4 className="font-bold mb-4 text-lg">Skills</h4>
            <ul className="space-y-2 text-gray-600 mb-6">
              <li className="flex items-center">✅ Arduino IDE</li>
              <li className="flex items-center">✅ Node-RED</li>
              <li className="flex items-center">✅ Microsoft SQL Server</li>
              <li className="flex items-center">✅ IoT Platform</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-50 py-8 text-center border-t">
        <p className="text-gray-500">&copy; 2025 Portfolio Zharfan.</p>
      </footer>
    </div>
  )
}

export default ProjectDetail