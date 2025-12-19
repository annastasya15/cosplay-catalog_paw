import { useState, useEffect } from "react";
import { loginUser } from "../services/api";

export default function Login({ onLogin, onSwitch }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [shakeError, setShakeError] = useState(false);
  const [activeInput, setActiveInput] = useState(null);

  useEffect(() => {
    // Add some floating particles on mount
    createFloatingParticles();
  }, []);

  const createFloatingParticles = () => {
    const container = document.getElementById('login-container');
    if (!container) return;

    for (let i = 0; i < 15; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute rounded-full';
      particle.style.width = `${Math.random() * 20 + 5}px`;
      particle.style.height = particle.style.width;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.background = Math.random() > 0.5 
        ? 'radial-gradient(circle, #ec4899, transparent)' 
        : 'radial-gradient(circle, #8b5cf6, transparent)';
      particle.style.opacity = '0.4';
      particle.style.filter = 'blur(2px)';
      particle.style.animation = `float ${Math.random() * 10 + 10}s infinite ease-in-out`;
      particle.style.animationDelay = `${Math.random() * 5}s`;
      container.appendChild(particle);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (shakeError) setShakeError(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const res = await loginUser(form);
      
      // Success animation
      const button = e.target.querySelector('button[type="submit"]');
      if (button) {
        button.classList.add('scale-95', 'bg-gradient-to-r', 'from-green-500', 'to-emerald-600');
        setTimeout(() => {
          button.classList.remove('scale-95');
        }, 150);
      }
      
      // Simulate loading for better UX
      setTimeout(() => {
        localStorage.setItem("user", JSON.stringify(res.data));
        
        // Add success notification
        const notification = document.createElement('div');
        notification.className = 'fixed top-4 right-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-3 rounded-xl shadow-xl z-50 animate-slide-in-right';
        notification.innerHTML = `
          <div class="flex items-center gap-2">
            <span class="text-lg">✨</span>
            <span>Login berhasil! Selamat datang, ${res.data.username}!</span>
          </div>
        `;
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
        
        onLogin(res.data);
      }, 800);
      
    } catch (err) {
      console.error("Login error:", err);
      
      // Error animation
      setShakeError(true);
      
      // Error notification
      const notification = document.createElement('div');
      notification.className = 'fixed top-4 right-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white px-4 py-3 rounded-xl shadow-xl z-50 animate-slide-in-right';
      notification.innerHTML = `
        <div class="flex items-center gap-2">
          <span class="text-lg">⚠️</span>
          <span>Login gagal. Cek username & password Anda.</span>
        </div>
      `;
      document.body.appendChild(notification);
      setTimeout(() => notification.remove(), 3000);
      
      setIsLoading(false);
    }
  };

  return (
    <div 
      id="login-container"
      className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-600"
    >
      {/* Background Animated Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large Floating Orbs */}
        <div className="absolute w-[600px] h-[600px] bg-gradient-to-r from-pink-500/30 to-purple-600/30 rounded-full blur-3xl -top-40 -left-40 animate-orb-float"></div>
        <div className="absolute w-[500px] h-[500px] bg-gradient-to-r from-blue-500/30 to-indigo-600/30 rounded-full blur-3xl -bottom-40 -right-40 animate-orb-float-reverse"></div>
        
        {/* Animated Gradient Mesh */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-pink-400 to-transparent rounded-full animate-ping-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-transparent to-blue-400 rounded-full animate-ping-slower"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 min-h-screen flex items-center justify-center p-4">
        {/* Decorative Corner Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 border-t-2 border-l-2 border-white/30 rounded-tl-3xl animate-fade-in"></div>
        <div className="absolute top-10 right-10 w-20 h-20 border-t-2 border-r-2 border-white/30 rounded-tr-3xl animate-fade-in"></div>
        <div className="absolute bottom-10 left-10 w-20 h-20 border-b-2 border-l-2 border-white/30 rounded-bl-3xl animate-fade-in"></div>
        <div className="absolute bottom-10 right-10 w-20 h-20 border-b-2 border-r-2 border-white/30 rounded-br-3xl animate-fade-in"></div>

        {/* Login Card */}
        <div className={`relative w-full max-w-md animate-slide-up ${shakeError ? 'animate-shake' : ''}`}>
          {/* Card Glow Effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 rounded-3xl blur-2xl opacity-60 -z-10"></div>
          
          {/* Main Card */}
          <div className="glass-card rounded-3xl p-8 shadow-2xl border border-white/20 backdrop-blur-xl">
            {/* Logo Header */}
            <div className="text-center mb-8">
              <div className="inline-block p-4 bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl shadow-lg mb-4 animate-bounce-slow">
                <span className="text-4xl">🎭</span>
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent mb-2">
                Cosplay Catalog
              </h1>
              <p className="text-white/70 text-sm">
                Masuk ke dunia cosplay yang penuh warna ✨
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Username Input */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                <div className="relative">
                  <div className="absolute left-3 top-3 text-xl text-white/60">
                    👤
                  </div>
                  <input
                    name="username"
                    placeholder="Username"
                    value={form.username}
                    onChange={handleChange}
                    onFocus={() => setActiveInput('username')}
                    onBlur={() => setActiveInput(null)}
                    required
                    disabled={isLoading}
                    className={`w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border-2 backdrop-blur-sm text-white placeholder-white/60 outline-none transition-all duration-300 ${
                      activeInput === 'username' 
                        ? 'border-pink-400 shadow-lg shadow-pink-500/20' 
                        : 'border-white/20 hover:border-white/40'
                    } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                <div className="relative">
                  <div className="absolute left-3 top-3 text-xl text-white/60">
                    🔒
                  </div>
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    onFocus={() => setActiveInput('password')}
                    onBlur={() => setActiveInput(null)}
                    required
                    disabled={isLoading}
                    className={`w-full pl-12 pr-12 py-3 rounded-xl bg-white/10 border-2 backdrop-blur-sm text-white placeholder-white/60 outline-none transition-all duration-300 ${
                      activeInput === 'password' 
                        ? 'border-purple-400 shadow-lg shadow-purple-500/20' 
                        : 'border-white/20 hover:border-white/40'
                    } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-white/60 hover:text-white transition-colors"
                    disabled={isLoading}
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl blur opacity-30 group-hover:opacity-50 transition duration-500"></div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`relative w-full py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 ${
                    isLoading ? 'opacity-90 cursor-wait' : 'hover:scale-[1.02] active:scale-95'
                  }`}
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Memproses...
                    </>
                  ) : (
                    <>
                      <span className="text-lg">✨</span>
                      Masuk Sekarang
                      <span className="text-lg ml-1">→</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Divider */}
            <div className="flex items-center my-6">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
              <span className="px-3 text-white/50 text-sm">atau</span>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
            </div>

            {/* Register Link */}
            <div className="text-center">
              <p className="text-white/70 text-sm mb-3">
                Belum punya akun? Bergabunglah sekarang!
              </p>
              <button
                type="button"
                onClick={onSwitch}
                disabled={isLoading}
                className={`px-6 py-2 bg-gradient-to-r from-transparent to-white/10 border border-white/20 text-white rounded-full hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95 ${
                  isLoading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <span className="flex items-center gap-2">
                  <span>👑</span>
                  Daftar Akun Baru
                </span>
              </button>
            </div>

            {/* Quick Tips */}
            <div className="mt-6 p-3 bg-white/5 rounded-xl border border-white/10">
              <p className="text-white/50 text-xs text-center">
                💡 Tips: Gunakan username & password yang mudah diingat
              </p>
            </div>
          </div>

          {/* Floating Elements around card */}
          <div className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full animate-bounce-slow"></div>
          <div className="absolute -bottom-6 -left-6 w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full animate-bounce-slow" style={{animationDelay: '1s'}}></div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 left-0 right-0 text-center">
        <p className="text-white/40 text-xs">
          Cosplay Catalog • {new Date().getFullYear()} • Made with ❤️
        </p>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(40px);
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
            transform: translateY(-15px);
          }
        }
        
        @keyframes slide-in-right {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes orb-float {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          25% {
            transform: translate(20px, -20px) rotate(90deg);
          }
          50% {
            transform: translate(0, -40px) rotate(180deg);
          }
          75% {
            transform: translate(-20px, -20px) rotate(270deg);
          }
        }
        
        @keyframes orb-float-reverse {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          25% {
            transform: translate(-20px, 20px) rotate(-90deg);
          }
          50% {
            transform: translate(0, 40px) rotate(-180deg);
          }
          75% {
            transform: translate(20px, 20px) rotate(-270deg);
          }
        }
        
        @keyframes ping-slow {
          0% {
            transform: scale(1);
            opacity: 0.5;
          }
          100% {
            transform: scale(2);
            opacity: 0;
          }
        }
        
        @keyframes ping-slower {
          0% {
            transform: scale(1);
            opacity: 0.3;
          }
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-100px) rotate(180deg);
          }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        
        .animate-slide-in-right {
          animation: slide-in-right 0.4s ease-out;
        }
        
        .animate-orb-float {
          animation: orb-float 20s ease-in-out infinite;
        }
        
        .animate-orb-float-reverse {
          animation: orb-float-reverse 25s ease-in-out infinite;
        }
        
        .animate-ping-slow {
          animation: ping-slow 4s ease-out infinite;
        }
        
        .animate-ping-slower {
          animation: ping-slower 6s ease-out infinite;
        }
        
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
        
        .glass-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
        }
        
        /* Custom input placeholder color */
        ::placeholder {
          color: rgba(255, 255, 255, 0.6);
        }
        
        /* Remove number input spinner */
        input[type="number"]::-webkit-inner-spin-button,
        input[type="number"]::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
      `}</style>
    </div>
  );
}