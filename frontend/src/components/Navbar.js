import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar({ user, onLogout }) {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    // Add animation before logout
    document.body.classList.add('animate-pulse');
    setTimeout(() => {
      onLogout();
      document.body.classList.remove('animate-pulse');
    }, 300);
  };

  const menuItems = {
    user: [
      { path: "/", label: "Beranda", icon: "🏠" },
      { path: "/wishlist", label: "Wishlist", icon: "💝" }
    ],
    admin: [
      { path: "/", label: "🛠️ Dashboard", icon: "📊" }
    ]
  };

  return (
    <>
      {/* Navbar Container */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-gradient-to-r from-gray-900/95 to-gray-800/95 backdrop-blur-xl shadow-2xl py-3'
          : 'bg-gradient-to-r from-gray-900 to-gray-800 py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo/Brand */}
            <div className="flex items-center gap-3">
              <Link 
                to="/" 
                className="flex items-center gap-3 group"
                onMouseEnter={() => setHoveredItem('logo')}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <div className={`p-2 rounded-xl transition-all duration-500 ${
                  hoveredItem === 'logo' 
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 scale-110'
                    : 'bg-gradient-to-r from-blue-600 to-cyan-600'
                }`}>
                  <span className="text-xl">🎭</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                    Cosplay Catalog
                  </span>
                  <span className="text-xs text-gray-400">
                    {user.role === 'admin' ? 'Admin Panel' : 'Marketplace'}
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-2">
              {/* User Menu */}
              {user.role === "user" && menuItems.user.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onMouseEnter={() => setHoveredItem(item.path)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={`relative px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                    isActive(item.path)
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg scale-105'
                      : hoveredItem === item.path
                      ? 'bg-gradient-to-r from-gray-700 to-gray-800 text-gray-200 shadow-md'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-lg">{item.icon}</span>
                    {item.label}
                  </span>
                  
                  {/* Active Indicator */}
                  {isActive(item.path) && (
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full"></div>
                  )}
                </Link>
              ))}

              {/* Admin Menu */}
              {user.role === "admin" && menuItems.admin.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onMouseEnter={() => setHoveredItem(item.path)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={`relative px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                    isActive(item.path)
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105'
                      : hoveredItem === item.path
                      ? 'bg-gradient-to-r from-gray-700 to-gray-800 text-gray-200 shadow-md'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-lg">{item.icon}</span>
                    {item.label}
                  </span>
                  
                  {/* Active Indicator */}
                  {isActive(item.path) && (
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                  )}
                </Link>
              ))}

              {/* Separator */}
              <div className="w-px h-6 bg-gray-700 mx-2"></div>

              {/* User Info */}
              <div 
                className="flex items-center gap-3 px-3 py-2 rounded-lg bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm"
                onMouseEnter={() => setHoveredItem('user')}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <div className={`p-2 rounded-lg transition-all duration-300 ${
                  hoveredItem === 'user'
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500'
                    : 'bg-gradient-to-r from-gray-700 to-gray-800'
                }`}>
                  <span className="text-sm">
                    {user.role === 'admin' ? '👑' : '👤'}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white">
                    {user.username}
                  </span>
                  <span className={`text-xs font-bold transition-all duration-300 ${
                    user.role === 'admin'
                      ? 'text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text'
                      : 'text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text'
                  }`}>
                    {user.role.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                onMouseEnter={() => setHoveredItem('logout')}
                onMouseLeave={() => setHoveredItem(null)}
                className="relative px-4 py-2 bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-xl font-medium hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 group"
              >
                <span className={`transition-transform duration-300 ${hoveredItem === 'logout' ? 'rotate-12' : ''}`}>
                  🚪
                </span>
                <span>Logout</span>
                
                {/* Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-rose-600 to-pink-600 rounded-xl blur opacity-0 group-hover:opacity-30 transition duration-500 -z-10"></div>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-gradient-to-r from-gray-800 to-gray-900 text-gray-300 hover:text-white transition-all duration-300"
            >
              {isMobileMenuOpen ? (
                <span className="text-2xl">✕</span>
              ) : (
                <span className="text-2xl">☰</span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-500 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="px-4 pt-2 pb-4 space-y-2 bg-gradient-to-b from-gray-800 to-gray-900 border-t border-gray-700">
            
            {/* Mobile Menu Items */}
            {user.role === "user" && menuItems.user.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                  isActive(item.path)
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="text-lg">{item.icon}</span>
                  {item.label}
                </span>
              </Link>
            ))}

            {user.role === "admin" && menuItems.admin.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                  isActive(item.path)
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="text-lg">{item.icon}</span>
                  {item.label}
                </span>
              </Link>
            ))}

            {/* Mobile User Info */}
            <div className="px-4 py-3 rounded-xl bg-gradient-to-r from-gray-800 to-gray-900">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-r from-gray-700 to-gray-800">
                  <span>{user.role === 'admin' ? '👑' : '👤'}</span>
                </div>
                <div className="flex-1">
                  <div className="font-medium text-white">{user.username}</div>
                  <div className={`text-xs font-bold ${
                    user.role === 'admin' ? 'text-purple-400' : 'text-blue-400'
                  }`}>
                    {user.role.toUpperCase()}
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Logout Button */}
            <button
              onClick={handleLogout}
              className="w-full px-4 py-3 bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-300 active:scale-95 flex items-center justify-center gap-2"
            >
              <span>🚪</span>
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Navigation Indicator Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>
      </nav>

      {/* Spacer for fixed navbar */}
      <div className={`transition-all duration-500 ${isScrolled ? 'h-16' : 'h-20'}`}></div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes pulse-subtle {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }
        
        .animate-pulse-subtle {
          animation: pulse-subtle 2s ease-in-out infinite;
        }
        
        /* Smooth transitions for navbar */
        nav {
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        /* Custom scrollbar for navbar context */
        ::-webkit-scrollbar {
          width: 6px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #8b5cf6);
          border-radius: 3px;
        }
      `}</style>
    </>
  );
}