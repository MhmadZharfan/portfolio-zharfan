import { useState } from 'react' // 👈 WAJIB IMPORT INI
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react' // Opsional: Kalau mau icon panah bagus (install lucide-react), kalo gak pake text "<" ">" aja

function ProjectDetail() {
  
  // 1. DAFTAR GAMBAR YANG MAU DI-SLIDE
  const slides = [
    "/images/android.jpg",   // Gambar 1
    "/images/lokaiot.jpg", // Gambar 2 (Siapin filenya!)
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
        <span className="text-blue-600 font-bold tracking-wide uppercase text-sm">App Development</span>
        <h1 className="text-4xl md:text-5xl font-extrabold mt-2 mb-6 text-gray-900">Fan tech Lokatani</h1>
        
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
              Dalam proyek ini, saya membangun sebuah aplikasi yang berfungsi untuk melakukan monitoring suhu dan kelembapan pada greenhouse hidroponik secara real-time. Aplikasi ini dirancang untuk membantu pengguna dalam memantau kondisi lingkungan tanaman agar tetap berada pada rentang optimal, sehingga dapat mendukung pertumbuhan dan produktivitas tanaman. Sistem monitoring terintegrasi dengan sensor dan platform berbasis Internet of Things (IoT) sehingga data suhu dan kelembapan dapat dikirim, disimpan, dan ditampilkan secara berkala melalui aplikasi. Dengan adanya aplikasi ini, proses pemantauan menjadi lebih efisien, akurat, dan dapat dilakukan dari jarak jauh tanpa perlu pengecekan manual.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Saya membuat desain antarmuka pengguna (User Interface) untuk aplikasi monitoring serta mengembangkan bagian frontend aplikasi agar tampilan mudah dipahami dan nyaman digunakan dalam memantau data.
            </p>
          </div>

          {/* Sidebar Info */}
          <div className="bg-gray-50 p-6 rounded-xl h-fit">
            <h4 className="font-bold mb-4 text-lg">Skills</h4>
            <ul className="space-y-2 text-gray-600 mb-6">
              <li className="flex items-center">✅ Figma</li>
              <li className="flex items-center">✅ Android Studio</li>
              <li className="flex items-center">✅ Kotlin</li>
              <li className="flex items-center">✅ Firebase</li>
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