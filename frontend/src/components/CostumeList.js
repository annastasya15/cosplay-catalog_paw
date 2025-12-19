import { useEffect, useState } from "react";
import { getCostumes, deleteCostume, toggleWishlist } from "../services/api";

const user = JSON.parse(localStorage.getItem("user"));

export default function CostumeList({ isAdmin, onEdit }) {
  const [costumes, setCostumes] = useState([]);
  const [filters, setFilters] = useState({ namaKarakter: "", event: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [searchDebounce, setSearchDebounce] = useState(null);

  // Fungsi untuk format URL WhatsApp
  const formatWhatsAppUrl = (phoneNumber, characterName) => {
    const cleanNumber = phoneNumber.replace(/\D/g, '');
    
    let finalNumber = cleanNumber;
    
    if (cleanNumber.startsWith('0')) {
      finalNumber = '62' + cleanNumber.substring(1);
    } else if (!cleanNumber.startsWith('62')) {
      finalNumber = '62' + cleanNumber;
    }
    
    finalNumber = finalNumber.replace(/\D/g, '');
    
    const message = `Halo! Saya tertarik dengan costume *${characterName}* yang Anda jual. Apakah masih tersedia?`;
    const encodedMessage = encodeURIComponent(message);
    
    return `https://wa.me/${finalNumber}?text=${encodedMessage}`;
  };

  // Fungsi untuk handle klik kontak seller
  const handleContactSeller = (phoneNumber, characterName) => {
    if (!phoneNumber || phoneNumber.trim() === '') {
      alert('Nomor kontak seller tidak tersedia');
      return;
    }
    
    const digitsOnly = phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      alert('Nomor telepon tidak valid');
      return;
    }
    
    const whatsappUrl = formatWhatsAppUrl(phoneNumber, characterName);
    
    const confirmMessage = `Anda akan menghubungi seller via WhatsApp:\n\nNomor: ${phoneNumber}\nCostume: ${characterName}\n\nLanjutkan?`;
    
    if (window.confirm(confirmMessage)) {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }
  };

  // Fetch data dengan loading state
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const res = await getCostumes(filters);
      setCostumes(res.data);
    } catch (error) {
      console.error("Error fetching costumes:", error);
      alert("Gagal memuat data costumes");
    } finally {
      setIsLoading(false);
    }
  };

  // Debounce search untuk performa
  const handleSearchChange = (e) => {
    const newFilters = { ...filters, namaKarakter: e.target.value };
    setFilters(newFilters);
    
    if (searchDebounce) clearTimeout(searchDebounce);
    
    const timer = setTimeout(() => {
      fetchData();
    }, 500);
    
    setSearchDebounce(timer);
  };

  useEffect(() => {
    fetchData();
    return () => {
      if (searchDebounce) clearTimeout(searchDebounce);
    };
  }, []);

  const handleDelete = async (id, characterName) => {
    if (!window.confirm(`Apakah Anda yakin ingin menghapus costume "${characterName}"?`)) return;
    
    try {
      await deleteCostume(id);
      alert("Costume berhasil dihapus");
      
      // Animation feedback
      const deletedElement = document.getElementById(`costume-${id}`);
      if (deletedElement) {
        deletedElement.classList.add('opacity-0', 'scale-95');
        setTimeout(() => fetchData(), 300);
      } else {
        fetchData();
      }
    } catch (error) {
      console.error("Error deleting costume:", error);
      alert("Gagal menghapus costume");
    }
  };

  const handleToggleWishlist = async (costumeId, characterName) => {
    if (!user || !user._id) {
      alert("Silakan login terlebih dahulu");
      return;
    }
    
    try {
      await toggleWishlist(costumeId, user._id);
      
      // Heart animation
      const heartButton = document.activeElement;
      if (heartButton) {
        heartButton.classList.add('scale-125');
        setTimeout(() => heartButton.classList.remove('scale-125'), 300);
      }
      
      alert(`"${characterName}" telah ditambahkan ke wishlist ❤️`);
    } catch (error) {
      console.error("Error toggling wishlist:", error);
      alert("Gagal memperbarui wishlist");
    }
  };

  const formatPhoneDisplay = (phone) => {
    if (!phone) return "-";
    
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length <= 4) return phone;
    
    if (cleaned.length <= 8) {
      return `${cleaned.substring(0, 4)}-${cleaned.substring(4)}`;
    }
    
    return `${cleaned.substring(0, 4)}-${cleaned.substring(4, 8)}-${cleaned.substring(8, 12)}`;
  };

  const eventColors = {
    "Anime": "bg-gradient-to-r from-pink-500 to-rose-600",
    "Game": "bg-gradient-to-r from-blue-500 to-cyan-600",
    "Film": "bg-gradient-to-r from-purple-500 to-indigo-600",
    "Event Lain": "bg-gradient-to-r from-amber-500 to-orange-600"
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* 🔍 FILTER SECTION dengan efek glassmorphism */}
        <div className="mb-8 animate-slide-down">
          <div className="glass-card rounded-2xl shadow-xl p-6 mb-6 border border-white/20 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl shadow-lg">
                <span className="text-xl">🔍</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-900 bg-clip-text text-transparent">
                  Filter Costume
                </h2>
                <p className="text-gray-600">Temukan costume favorit Anda</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search Input */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                <div className="relative">
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-white/80 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:ring-opacity-50 focus:outline-none transition-all duration-300 placeholder-gray-500"
                    placeholder="Cari nama karakter..."
                    value={filters.namaKarakter}
                    onChange={handleSearchChange}
                  />
                  <div className="absolute right-3 top-3">
                    <span className="text-gray-400">🎭</span>
                  </div>
                </div>
              </div>
              
              {/* Event Select */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                <div className="relative">
                  <select
                    className="w-full px-4 py-3 bg-white/80 rounded-xl border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:ring-opacity-50 focus:outline-none transition-all duration-300 appearance-none cursor-pointer"
                    value={filters.event}
                    onChange={(e) => {
                      setFilters({...filters, event: e.target.value});
                      fetchData();
                    }}
                  >
                    <option value="" className="text-gray-500">Semua Event</option>
                    <option value="Anime" className="text-pink-600">🎌 Anime</option>
                    <option value="Game" className="text-blue-600">🎮 Game</option>
                    <option value="Film" className="text-purple-600">🎬 Film</option>
                    <option value="Event Lain" className="text-amber-600">🎉 Event Lain</option>
                  </select>
                  <div className="absolute right-3 top-3 pointer-events-none">
                    <span className="text-gray-400">▼</span>
                  </div>
                </div>
              </div>
              
              {/* Search Button */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl blur opacity-30 group-hover:opacity-50 transition duration-500"></div>
                <button
                  onClick={fetchData}
                  disabled={isLoading}
                  className="relative w-full px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Mencari...
                    </>
                  ) : (
                    <>
                      <span>🔎</span>
                      Cari Costume
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
          
          {/* Results Counter */}
          <div className="glass-card rounded-2xl p-4 shadow-md mb-6 border border-white/20 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${isLoading ? 'animate-pulse bg-gradient-to-r from-gray-300 to-gray-400' : 'bg-gradient-to-r from-blue-100 to-cyan-100'}`}>
                  <span className="text-blue-600">📊</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">
                    {isLoading ? 'Memuat data...' : `Menampilkan ${costumes.length} Costume`}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {isLoading ? 'Mohon tunggu sebentar' : 'Siap untuk dipilih!'}
                  </p>
                </div>
              </div>
              {costumes.length > 0 && !isLoading && (
                <div className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full text-sm font-semibold shadow-md animate-bounce-slow">
                  ✨ {costumes.length} ditemukan
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 📋 COSTUME LIST */}
        {isLoading ? (
          <div className="flex justify-center items-center min-h-[400px]">
            <div className="text-center">
              <div className="inline-block p-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl mb-4 animate-pulse">
                <span className="text-4xl">🎭</span>
              </div>
              <p className="text-gray-600 font-medium">Memuat costume...</p>
            </div>
          </div>
        ) : costumes.length === 0 ? (
          <div className="glass-card rounded-2xl p-8 text-center shadow-xl border border-white/20 backdrop-blur-sm animate-fade-in">
            <div className="inline-block p-6 bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl mb-4">
              <span className="text-4xl">😔</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Tidak ada costume ditemukan</h3>
            <p className="text-gray-600 mb-6">Coba gunakan filter yang berbeda atau tambah costume baru</p>
            <button
              onClick={() => {
                setFilters({ namaKarakter: "", event: "" });
                fetchData();
              }}
              className="px-6 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full font-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              ↻ Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
            {costumes.map((c, index) => (
              <div
                key={c._id}
                id={`costume-${c._id}`}
                className="group relative transition-all duration-500 hover:scale-[1.02]"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Card Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-500 -z-10"></div>
                
                <div className="glass-card rounded-2xl shadow-xl border border-white/20 backdrop-blur-sm overflow-hidden h-full flex flex-col">
                  
                  {/* Image Section */}
                  <div className="relative overflow-hidden">
                    <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                      <img
                        src={`http://localhost:5000/assets/${c.foto}`}
                        alt={c.namaKarakter}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
                        }}
                      />
                    </div>
                    {/* Event Badge */}
                    <div className="absolute top-3 left-3">
                      <span className={`px-3 py-1 ${eventColors[c.event] || 'bg-gradient-to-r from-gray-600 to-gray-800'} text-white text-xs font-bold rounded-full shadow-lg`}>
                        {c.event}
                      </span>
                    </div>
                    {/* Character Name Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent p-4">
                      <h3 className="text-xl font-bold text-white drop-shadow-lg">
                        {c.namaKarakter}
                      </h3>
                    </div>
                  </div>
                  
                  {/* Content Section */}
                  <div className="p-5 flex-grow flex flex-col">
                    {/* Description */}
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">
                      {c.deskripsi}
                    </p>
                    
                    {/* Materials */}
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-gray-500">🎨</span>
                        <span className="text-sm font-medium text-gray-700">Bahan:</span>
                      </div>
                      <p className="text-gray-800 font-medium pl-6">{c.bahan}</p>
                    </div>
                    
                    {/* Contact Info */}
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-gray-500">📞</span>
                        <span className="text-sm font-medium text-gray-700">Kontak Seller:</span>
                      </div>
                      <div className="pl-6">
                        <div className="inline-block px-3 py-2 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border border-gray-200">
                          <code className="font-mono text-gray-800 font-semibold">
                            {formatPhoneDisplay(c.kontakSeller)}
                          </code>
                        </div>
                      </div>
                    </div>
                    
                    {/* Timestamp */}
                    <div className="text-xs text-gray-500 mb-6 flex items-center gap-2">
                      <span>📅</span>
                      <span>Ditambahkan: {new Date(c.createdAt).toLocaleDateString('id-ID', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}</span>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="mt-auto space-y-3">
                      {/* WhatsApp Button */}
                      <button
                        onClick={() => handleContactSeller(c.kontakSeller, c.namaKarakter)}
                        className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 group/wa"
                        title="Hubungi Seller via WhatsApp"
                      >
                        <span className="text-xl transition-transform duration-300 group-hover/wa:scale-125">💬</span>
                        <span>WhatsApp Seller</span>
                      </button>
                      
                      {/* Secondary Buttons */}
                      <div className="flex gap-2">
                        {/* Wishlist Button (User only) */}
                        {!isAdmin && (
                          <button
                            onClick={() => handleToggleWishlist(c._id, c.namaKarakter)}
                            className="flex-1 py-2 bg-gradient-to-r from-rose-50 to-pink-50 text-rose-600 border border-rose-200 font-medium rounded-lg hover:bg-gradient-to-r hover:from-rose-100 hover:to-pink-100 transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 group/wishlist"
                            title="Tambahkan ke wishlist"
                          >
                            <span className="transition-transform duration-300 group-hover/wishlist:scale-125">❤️</span>
                            Wishlist
                          </button>
                        )}
                        
                        {/* Edit & Delete Buttons (Admin only) */}
                        {isAdmin && (
                          <>
                            <button
                              onClick={() => onEdit(c)}
                              className="flex-1 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 group/edit"
                            >
                              <span className="transition-transform duration-300 group-hover/edit:scale-125">✏️</span>
                              Edit
                            </button>
                            
                            <button
                              onClick={() => handleDelete(c._id, c.namaKarakter)}
                              className="flex-1 py-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 group/delete"
                            >
                              <span className="transition-transform duration-300 group-hover/delete:scale-125">🗑️</span>
                              Hapus
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Floating Scroll to Top */}
        {costumes.length > 3 && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 p-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 active:scale-95 z-50 animate-bounce-slow"
          >
            <span className="text-xl">⬆️</span>
          </button>
        )}
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        .animate-slide-down {
          animation: slide-down 0.6s ease-out;
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s infinite;
        }
        
        .glass-card {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(10px);
        }
        
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        /* Smooth image loading */
        img {
          transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 10px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #8b5cf6);
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #2563eb, #7c3aed);
        }
      `}</style>
    </div>
  );
}