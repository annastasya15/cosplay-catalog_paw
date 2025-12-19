import { useEffect, useState } from "react";
import { getCostumes, toggleWishlist } from "../services/api";

export default function UserDashboard({ user }) {
  const [costumes, setCostumes] = useState([]);
  const [filters, setFilters] = useState({
    namaKarakter: "",
    event: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [searchDebounce, setSearchDebounce] = useState(null);
  const [wishlistAnimating, setWishlistAnimating] = useState({});
  const [activeWishlist, setActiveWishlist] = useState(new Set());

  // Format WhatsApp URL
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
    
    const confirmMessage = `Hubungi seller via WhatsApp:\n\nCostume: ${characterName}\nNomor: ${phoneNumber}\n\nLanjutkan?`;
    
    if (window.confirm(confirmMessage)) {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }
  };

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

  // Debounce search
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

  const handleWishlist = async (costumeId, characterName) => {
    if (!user || !user._id) {
      alert("Silakan login terlebih dahulu");
      return;
    }

    // Animation state
    setWishlistAnimating(prev => ({ ...prev, [costumeId]: true }));
    
    try {
      await toggleWishlist(costumeId, user._id);
      
      // Toggle active state
      setActiveWishlist(prev => {
        const newSet = new Set(prev);
        if (newSet.has(costumeId)) {
          newSet.delete(costumeId);
        } else {
          newSet.add(costumeId);
        }
        return newSet;
      });

      // Animation feedback
      setTimeout(() => {
        setWishlistAnimating(prev => ({ ...prev, [costumeId]: false }));
      }, 600);

      alert(`"${characterName}" ${activeWishlist.has(costumeId) ? 'dihapus dari' : 'ditambahkan ke'} wishlist ❤️`);

    } catch (error) {
      console.error("Error toggling wishlist:", error);
      alert("Gagal memperbarui wishlist");
      setWishlistAnimating(prev => ({ ...prev, [costumeId]: false }));
    }
  };

  const formatPhoneDisplay = (phone) => {
    if (!phone) return "-";
    const cleaned = phone.replace(/\D/g, '');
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* HERO SECTION */}
        <div className="mb-10 animate-fade-in">
          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl shadow-2xl mb-4 animate-float">
              <span className="text-4xl">🎭</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
              Cosplay Marketplace
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Temukan costume cosplay terbaik untuk event favoritmu! Hubungi seller langsung via WhatsApp.
            </p>
          </div>

          {/* User Welcome Card */}
          <div className="glass-card rounded-2xl p-6 shadow-xl mb-8 border border-white/30 backdrop-blur-sm">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl shadow-lg">
                  <span className="text-2xl">👤</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">Halo, {user?.name || "Cosplayer"}!</h2>
                  <p className="text-gray-600">Selamat berbelanja costume cosplay</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full text-sm font-semibold shadow-md animate-pulse">
                  🛍️ Mode Pembeli
                </div>
                <div className="text-sm text-gray-500">
                  ID: {user?._id?.substring(0, 8)}...
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FILTER SECTION */}
        <div className="mb-10 animate-slide-up">
          <div className="glass-card rounded-2xl p-6 shadow-xl mb-6 border border-white/30 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl shadow-lg">
                <span className="text-xl">🔍</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Cari Costume Impianmu</h3>
                <p className="text-gray-600">Filter berdasarkan karakter atau event</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search Input */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                <div className="relative">
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-white/90 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-3 focus:ring-blue-200 focus:outline-none transition-all duration-300 placeholder-gray-500 shadow-sm"
                    placeholder="Nama karakter (Naruto, Genshin, dll)..."
                    value={filters.namaKarakter}
                    onChange={handleSearchChange}
                  />
                  <div className="absolute right-3 top-3">
                    <span className="text-gray-400">⚡</span>
                  </div>
                </div>
              </div>

              {/* Event Select */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                <div className="relative">
                  <select
                    className="w-full px-4 py-3 bg-white/90 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-3 focus:ring-purple-200 focus:outline-none transition-all duration-300 appearance-none cursor-pointer shadow-sm"
                    value={filters.event}
                    onChange={(e) => {
                      setFilters({...filters, event: e.target.value});
                      fetchData();
                    }}
                  >
                    <option value="" className="text-gray-500">🎪 Semua Event</option>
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
                      <span className="text-lg">✨</span>
                      Cari Costume
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Results Info */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="glass-card rounded-xl p-4 shadow-md border border-white/20 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${isLoading ? 'animate-pulse bg-gradient-to-r from-gray-300 to-gray-400' : 'bg-gradient-to-r from-purple-100 to-pink-100'}`}>
                  <span className="text-purple-600">📊</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">
                    {isLoading ? 'Memuat...' : `${costumes.length} Costume Tersedia`}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {isLoading ? 'Mohon tunggu sebentar' : 'Siap dipilih!'}
                  </p>
                </div>
              </div>
            </div>

            {costumes.length > 0 && !isLoading && (
              <div className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold shadow-md animate-bounce-slow">
                🎉 {costumes.length} costume ditemukan
              </div>
            )}
          </div>
        </div>

        {/* COSTUME LIST */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center min-h-[400px]">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-xl opacity-20 animate-pulse"></div>
              <div className="relative p-8 bg-white/80 rounded-3xl shadow-2xl">
                <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-700 font-medium">Memuat costume...</p>
                <p className="text-sm text-gray-500 mt-2">Menyiapkan koleksi terbaik untukmu</p>
              </div>
            </div>
          </div>
        ) : costumes.length === 0 ? (
          <div className="glass-card rounded-2xl p-8 text-center shadow-xl border border-white/30 backdrop-blur-sm animate-fade-in">
            <div className="inline-block p-6 bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl mb-4">
              <span className="text-4xl">🔍</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Tidak ada costume ditemukan</h3>
            <p className="text-gray-600 mb-6">Coba cari dengan kata kunci yang berbeda</p>
            <button
              onClick={() => {
                setFilters({ namaKarakter: "", event: "" });
                fetchData();
              }}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full font-medium hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
            >
              🔄 Tampilkan Semua
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {costumes.map((c, index) => (
              <div
                key={c._id}
                className={`group animate-fade-in-up`}
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'both' }}
              >
                {/* Card Container */}
                <div className="relative">
                  {/* Glow Effect */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-500 -z-10"></div>
                  
                  {/* Main Card */}
                  <div className="glass-card rounded-2xl shadow-xl border border-white/20 backdrop-blur-sm overflow-hidden h-full flex flex-col transform transition-all duration-500 group-hover:shadow-2xl group-hover:scale-[1.02]">
                    
                    {/* Image Section */}
                    <div className="relative overflow-hidden">
                      <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200">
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
                      <div className="absolute top-4 left-4">
                        <span className={`px-3 py-1.5 ${eventColors[c.event] || 'bg-gradient-to-r from-gray-600 to-gray-800'} text-white text-xs font-bold rounded-full shadow-lg`}>
                          {c.event}
                        </span>
                      </div>
                      
                      {/* Wishlist Heart */}
                      <button
                        onClick={() => handleWishlist(c._id, c.namaKarakter)}
                        className={`absolute top-4 right-4 p-2 rounded-full shadow-lg transition-all duration-300 ${
                          wishlistAnimating[c._id] 
                            ? 'animate-ping bg-pink-500' 
                            : activeWishlist.has(c._id)
                            ? 'bg-gradient-to-r from-pink-500 to-rose-600'
                            : 'bg-white/90 hover:bg-pink-50'
                        }`}
                      >
                        <span className={`text-lg ${activeWishlist.has(c._id) ? 'text-white' : 'text-gray-400 group-hover:text-pink-500'}`}>
                          {activeWishlist.has(c._id) ? '❤️' : '🤍'}
                        </span>
                      </button>
                    </div>
                    
                    {/* Content Section */}
                    <div className="p-5 flex-grow flex flex-col">
                      {/* Character Name */}
                      <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-purple-600 transition-colors duration-300">
                        {c.namaKarakter}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
                        {c.deskripsi}
                      </p>
                      
                      {/* Materials */}
                      <div className="mb-3">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-gray-400 text-sm">🎨</span>
                          <span className="text-xs font-medium text-gray-700">BAHAN:</span>
                        </div>
                        <p className="text-gray-800 text-sm font-medium pl-6">{c.bahan}</p>
                      </div>
                      
                      {/* Contact Info */}
                      <div className="mb-4">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-gray-400">📞</span>
                          <span className="text-xs font-medium text-gray-700">KONTAK SELLER:</span>
                        </div>
                        <div className="pl-6">
                          <div className="inline-block px-3 py-2 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border border-gray-200">
                            <code className="font-mono text-gray-800 font-semibold text-sm">
                              {formatPhoneDisplay(c.kontakSeller)}
                            </code>
                          </div>
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="mt-auto pt-4 border-t border-gray-100">
                        <div className="flex gap-2">
                          {/* WhatsApp Button */}
                          <button
                            onClick={() => handleContactSeller(c.kontakSeller, c.namaKarakter)}
                            className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl shadow hover:shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 group/wa"
                          >
                            <span className="text-xl transition-transform duration-300 group-hover/wa:rotate-12">💬</span>
                            <span className="text-sm">WhatsApp</span>
                          </button>
                          
                          {/* Wishlist Button */}
                          <button
                            onClick={() => handleWishlist(c._id, c.namaKarakter)}
                            disabled={wishlistAnimating[c._id]}
                            className={`px-4 py-3 rounded-xl shadow hover:shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-1 ${
                              activeWishlist.has(c._id)
                                ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white'
                                : 'bg-gradient-to-r from-gray-50 to-gray-100 text-gray-700 border border-gray-200'
                            }`}
                          >
                            {wishlistAnimating[c._id] ? (
                              <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                              <>
                                <span className="text-lg">
                                  {activeWishlist.has(c._id) ? '❤️' : '🤍'}
                                </span>
                                <span className="text-xs font-medium">
                                  {activeWishlist.has(c._id) ? 'Saved' : 'Save'}
                                </span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Floating Action Button */}
        {costumes.length > 0 && (
          <div className="fixed bottom-8 right-8 z-50">
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur opacity-30 group-hover:opacity-50 transition duration-500"></div>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="relative p-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 active:scale-95 animate-bounce-slow"
              >
                <span className="text-xl">⬆️</span>
              </button>
            </div>
          </div>
        )}

        {/* Footer Note */}
        <div className="mt-12 pt-8 border-t border-gray-200 text-center">
          <p className="text-gray-500 text-sm">
            💫 Selamat berbelanja! Hubungi seller untuk negosiasi harga langsung via WhatsApp
          </p>
          <p className="text-gray-400 text-xs mt-2">
            Cosplay Marketplace • {new Date().getFullYear()}
          </p>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 0.6s ease-out;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s infinite;
        }
        
        .glass-card {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(10px);
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #8b5cf6, #ec4899);
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #7c3aed, #db2777);
        }
      `}</style>
    </div>
  );
}