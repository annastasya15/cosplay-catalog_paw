import { useState, useEffect } from "react";
import CostumeForm from "../components/CostumeForm";
import CostumeList from "../components/CostumeList";

export default function AdminDashboard() {
  const [editCostume, setEditCostume] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(true);
  const [isPageLoaded, setIsPageLoaded] = useState(false);

  // Efek animasi saat component mount
  useEffect(() => {
    setIsPageLoaded(true);
    
    // Scroll ke form jika sedang edit
    if (editCostume) {
      setTimeout(() => {
        document.getElementById('form-section')?.scrollIntoView({ 
          behavior: 'smooth' 
        });
      }, 300);
    }
  }, [editCostume]);

  const handleEditClick = (costume) => {
    setEditCostume(costume);
    setIsFormVisible(true);
    
    // Efek feedback
    const button = document.activeElement;
    if (button) {
      button.classList.add('scale-95');
      setTimeout(() => button.classList.remove('scale-95'), 150);
    }
  };

  const toggleFormVisibility = () => {
    setIsFormVisible(!isFormVisible);
    if (!isFormVisible && editCostume) {
      setEditCostume(null);
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6 transition-all duration-500 ${isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER SECTION dengan animasi */}
        <div className={`mb-8 md:mb-10 transition-all duration-700 ${isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'}`}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-lg">
                <span className="text-2xl">🛠️</span>
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-900 bg-clip-text text-transparent">
                  Admin Dashboard
                </h1>
                <p className="text-gray-600 mt-1">Kelola costume dengan mudah</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="px-4 py-2 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-full text-sm font-semibold shadow-lg animate-pulse">
                ✨ Mode Admin
              </span>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-rose-600 to-indigo-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
                <button
                  onClick={toggleFormVisibility}
                  className="relative px-4 py-2 bg-white text-gray-800 font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  {isFormVisible ? "▲ Sembunyikan Form" : "▼ Tampilkan Form"}
                </button>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <p className="text-2xl font-bold text-gray-800">Aktif</p>
                </div>
                <div className="p-2 bg-green-100 rounded-full">
                  <span className="text-green-600">✓</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Mode</p>
                  <p className="text-2xl font-bold text-gray-800">
                    {editCostume ? "Edit" : "Tambah"}
                  </p>
                </div>
                <div className="p-2 bg-blue-100 rounded-full">
                  <span className="text-blue-600">{editCostume ? "✏️" : "➕"}</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Form</p>
                  <p className="text-2xl font-bold text-gray-800">
                    {isFormVisible ? "Terbuka" : "Tertutup"}
                  </p>
                </div>
                <div className="p-2 bg-purple-100 rounded-full">
                  <span className="text-purple-600">{isFormVisible ? "📄" : "📂"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FORM SECTION dengan slide animation */}
        <div 
          id="form-section"
          className={`mb-8 md:mb-12 transition-all duration-500 ${isFormVisible ? 'opacity-100 max-h-[2000px]' : 'opacity-0 max-h-0 overflow-hidden'}`}
        >
          <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
            {/* Form Header dengan gradient */}
            <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                    <span className="text-2xl">
                      {editCostume ? "✏️" : "➕"}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">
                      {editCostume ? "Edit Costume" : "Tambah Costume Baru"}
                    </h2>
                    <p className="text-white/80">
                      {editCostume ? "Perbarui detail costume" : "Tambahkan costume baru ke koleksi"}
                    </p>
                  </div>
                </div>
                
                {editCostume && (
                  <button
                    onClick={() => {
                      setEditCostume(null);
                      setIsFormVisible(true);
                    }}
                    className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-lg backdrop-blur-sm transition-all duration-300 hover:scale-105 active:scale-95"
                  >
                    + Tambah Baru
                  </button>
                )}
              </div>
            </div>
            
            {/* Form Content */}
            <div className="p-6 md:p-8">
              <CostumeForm
                editCostume={editCostume}
                onFinish={() => {
                  setEditCostume(null);
                  // Efek sukses
                  const formElement = document.getElementById('form-section');
                  if (formElement) {
                    formElement.classList.add('animate-pulse');
                    setTimeout(() => formElement.classList.remove('animate-pulse'), 1000);
                  }
                }}
              />
            </div>
          </div>
        </div>

        {/* LIST SECTION */}
        <div className={`transition-all duration-700 ${isPageLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Section Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full blur opacity-20"></div>
                <div className="relative p-3 bg-gradient-to-r from-amber-400 to-orange-500 rounded-xl shadow-lg">
                  <span className="text-2xl">👑</span>
                </div>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-900 bg-clip-text text-transparent">
                  Daftar Costume
                </h2>
                <p className="text-gray-600 mt-1">Kelola semua costume yang tersedia</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="hidden md:block px-3 py-1 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-full text-sm font-semibold shadow-md">
                ✨ Fitur Edit & Hapus
              </div>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                <button 
                  onClick={() => document.getElementById('costume-list-top')?.scrollIntoView({ behavior: 'smooth' })}
                  className="relative p-2 bg-white text-gray-700 rounded-full shadow hover:shadow-lg transition-all duration-300 hover:scale-110 active:scale-95"
                  title="Scroll ke atas"
                >
                  <span className="text-lg">⬆️</span>
                </button>
              </div>
            </div>
          </div>

          {/* Costume List Component */}
          <div id="costume-list-top">
            <CostumeList
              isAdmin
              onEdit={handleEditClick}
            />
          </div>
          
          {/* Floating Action Button untuk mobile */}
          <div className="fixed bottom-6 right-6 md:hidden z-10">
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full blur opacity-30 group-hover:opacity-50 transition duration-500"></div>
              <button
                onClick={toggleFormVisibility}
                className="relative p-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95"
              >
                <span className="text-2xl">
                  {isFormVisible ? "📂" : "📄"}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className={`mt-12 pt-8 border-t border-gray-200 transition-all duration-1000 ${isPageLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <div className="text-center text-gray-500 text-sm">
            <p>💡 Tips: Klik tombol WhatsApp pada costume untuk langsung terhubung dengan seller</p>
            <p className="mt-1">✨ Dashboard Admin • {new Date().getFullYear()}</p>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .floating {
          animation: float 3s ease-in-out infinite;
        }
        
        ::selection {
          background: rgba(139, 92, 246, 0.3);
        }
        
        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}