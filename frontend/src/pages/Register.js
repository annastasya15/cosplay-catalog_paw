import { useState, useEffect } from "react";
import { registerUser } from "../services/api";

export default function Register({ onSuccess }) {
  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [step, setStep] = useState(1);
  const [particles, setParticles] = useState([]);

  // Create floating particles on mount
  useEffect(() => {
    const newParticles = [];
    for (let i = 0; i < 20; i++) {
      newParticles.push({
        id: i,
        size: Math.random() * 15 + 5,
        x: Math.random() * 100,
        y: Math.random() * 100,
        color: Math.random() > 0.5 ? '#8b5cf6' : '#ec4899',
        duration: Math.random() * 20 + 10,
        delay: Math.random() * 5,
      });
    }
    setParticles(newParticles);
  }, []);

  // Check password strength
  useEffect(() => {
    if (!form.password) {
      setPasswordStrength(0);
      return;
    }

    let strength = 0;
    if (form.password.length >= 8) strength += 25;
    if (/[A-Z]/.test(form.password)) strength += 25;
    if (/[0-9]/.test(form.password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(form.password)) strength += 25;
    
    setPasswordStrength(strength);
  }, [form.password]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    // Clear error for this field
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const errors = {};
    
    if (!form.username.trim()) {
      errors.username = "Username harus diisi";
    } else if (form.username.length < 3) {
      errors.username = "Username minimal 3 karakter";
    }
    
    if (!form.password) {
      errors.password = "Password harus diisi";
    } else if (form.password.length < 6) {
      errors.password = "Password minimal 6 karakter";
    }
    
    if (form.password !== form.confirmPassword) {
      errors.confirmPassword = "Password tidak cocok";
    }
    
    return errors;
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength >= 75) return "from-emerald-500 to-green-600";
    if (passwordStrength >= 50) return "from-amber-500 to-yellow-600";
    if (passwordStrength >= 25) return "from-orange-500 to-red-600";
    return "from-gray-500 to-gray-700";
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength >= 75) return "Kuat";
    if (passwordStrength >= 50) return "Cukup";
    if (passwordStrength >= 25) return "Lemah";
    return "Sangat Lemah";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      
      // Shake animation for errors
      const formElement = e.target;
      formElement.classList.add('animate-shake');
      setTimeout(() => formElement.classList.remove('animate-shake'), 500);
      
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Animation before API call
      const submitButton = e.target.querySelector('button[type="submit"]');
      if (submitButton) {
        submitButton.classList.add('scale-95');
        setTimeout(() => submitButton.classList.remove('scale-95'), 150);
      }
      
      await registerUser({
        username: form.username,
        password: form.password
      });
      
      // Success animation sequence
      setStep(2);
      
      setTimeout(() => {
        // Success notification
        const notification = document.createElement('div');
        notification.className = 'fixed top-4 right-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white px-4 py-3 rounded-xl shadow-xl z-50 animate-slide-in-right';
        notification.innerHTML = `
          <div class="flex items-center gap-2">
            <span class="text-lg">🎉</span>
            <span>Register berhasil! Selamat bergabung, ${form.username}!</span>
          </div>
        `;
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
        
        // Delay before switching to login
        setTimeout(() => {
          onSuccess();
        }, 2000);
      }, 1000);
      
    } catch (err) {
      console.error("Register error:", err);
      
      // Error notification
      const notification = document.createElement('div');
      notification.className = 'fixed top-4 right-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white px-4 py-3 rounded-xl shadow-xl z-50 animate-slide-in-right';
      notification.innerHTML = `
        <div class="flex items-center gap-2">
          <span class="text-lg">⚠️</span>
          <span>Register gagal. Username mungkin sudah digunakan.</span>
        </div>
      `;
      document.body.appendChild(notification);
      setTimeout(() => notification.remove(), 3000);
      
      setIsLoading(false);
    }
  };

  const handleBackToLogin = () => {
    const registerCard = document.getElementById('register-card');
    if (registerCard) {
      registerCard.classList.add('animate-slide-out');
      setTimeout(() => onSuccess(), 300);
    } else {
      onSuccess();
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      {/* Floating Particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full animate-float"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            background: `radial-gradient(circle, ${particle.color}, transparent)`,
            opacity: 0.4,
            filter: 'blur(1px)',
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}

      {/* Background Orbs */}
      <div className="absolute w-[700px] h-[700px] bg-gradient-to-r from-indigo-600/30 to-purple-600/30 rounded-full blur-3xl -top-60 -left-60 animate-orb-float"></div>
      <div className="absolute w-[600px] h-[600px] bg-gradient-to-r from-pink-600/30 to-rose-600/30 rounded-full blur-3xl -bottom-60 -right-60 animate-orb-float-reverse"></div>

      {/* Main Content */}
      <div className="relative z-20 min-h-screen flex items-center justify-center p-4">
        <div 
          id="register-card"
          className={`relative w-full max-w-lg ${step === 1 ? 'animate-slide-up' : 'animate-scale-in'}`}
        >
          {/* Card Glow Effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl blur-2xl opacity-40 -z-10"></div>
          
          {/* Main Card */}
          <div className="glass-card rounded-3xl p-8 shadow-2xl border border-white/20 backdrop-blur-xl">
            
            {step === 1 ? (
              <>
                {/* Registration Header */}
                <div className="text-center mb-8">
                  <div className="inline-block p-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-lg mb-4 animate-bounce-slow">
                    <span className="text-4xl">👑</span>
                  </div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-indigo-200 bg-clip-text text-transparent mb-2">
                    Bergabung Sekarang
                  </h1>
                  <p className="text-white/70">
                    Buat akun untuk mengakses dunia cosplay yang lengkap
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Username Input */}
                  <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                    <div className="relative">
                      <div className="absolute left-3 top-3 text-xl text-white/60">
                        👤
                      </div>
                      <input
                        name="username"
                        placeholder="Pilih username unik"
                        value={form.username}
                        onChange={handleChange}
                        disabled={isLoading}
                        className={`w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border-2 backdrop-blur-sm text-white placeholder-white/60 outline-none transition-all duration-300 ${
                          formErrors.username 
                            ? 'border-rose-400 shadow-lg shadow-rose-500/20' 
                            : 'border-white/20 hover:border-white/40 focus:border-indigo-400'
                        } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                      />
                      {form.username && !formErrors.username && (
                        <div className="absolute right-3 top-3 text-xl text-green-400">
                          ✓
                        </div>
                      )}
                    </div>
                    {formErrors.username && (
                      <p className="mt-2 text-rose-300 text-sm flex items-center gap-1">
                        <span>⚠️</span> {formErrors.username}
                      </p>
                    )}
                    {form.username && !formErrors.username && (
                      <p className="mt-2 text-emerald-300 text-sm flex items-center gap-1">
                        <span>✨</span> Username tersedia
                      </p>
                    )}
                  </div>

                  {/* Password Input */}
                  <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                    <div className="relative">
                      <div className="absolute left-3 top-3 text-xl text-white/60">
                        🔐
                      </div>
                      <input
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Buat password kuat"
                        value={form.password}
                        onChange={handleChange}
                        disabled={isLoading}
                        className={`w-full pl-12 pr-12 py-3 rounded-xl bg-white/10 border-2 backdrop-blur-sm text-white placeholder-white/60 outline-none transition-all duration-300 ${
                          formErrors.password 
                            ? 'border-rose-400 shadow-lg shadow-rose-500/20' 
                            : 'border-white/20 hover:border-white/40 focus:border-purple-400'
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
                    {formErrors.password && (
                      <p className="mt-2 text-rose-300 text-sm flex items-center gap-1">
                        <span>⚠️</span> {formErrors.password}
                      </p>
                    )}
                    
                    {/* Password Strength Meter */}
                    {form.password && (
                      <div className="mt-3">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-white/70">Kekuatan password:</span>
                          <span className={`font-semibold ${
                            passwordStrength >= 75 ? 'text-emerald-400' :
                            passwordStrength >= 50 ? 'text-amber-400' :
                            passwordStrength >= 25 ? 'text-orange-400' : 'text-rose-400'
                          }`}>
                            {getPasswordStrengthText()}
                          </span>
                        </div>
                        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className={`h-full bg-gradient-to-r ${getPasswordStrengthColor()} transition-all duration-500`}
                            style={{ width: `${passwordStrength}%` }}
                          ></div>
                        </div>
                        <p className="text-white/50 text-xs mt-2">
                          💡 Gunakan huruf besar, angka, dan simbol untuk password yang lebih kuat
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Confirm Password Input */}
                  <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
                    <div className="relative">
                      <div className="absolute left-3 top-3 text-xl text-white/60">
                        🔒
                      </div>
                      <input
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Konfirmasi password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        disabled={isLoading}
                        className={`w-full pl-12 pr-12 py-3 rounded-xl bg-white/10 border-2 backdrop-blur-sm text-white placeholder-white/60 outline-none transition-all duration-300 ${
                          formErrors.confirmPassword 
                            ? 'border-rose-400 shadow-lg shadow-rose-500/20' 
                            : 'border-white/20 hover:border-white/40 focus:border-pink-400'
                        } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-3 text-white/60 hover:text-white transition-colors"
                        disabled={isLoading}
                      >
                        {showConfirmPassword ? '🙈' : '👁️'}
                      </button>
                    </div>
                    {formErrors.confirmPassword && (
                      <p className="mt-2 text-rose-300 text-sm flex items-center gap-1">
                        <span>⚠️</span> {formErrors.confirmPassword}
                      </p>
                    )}
                    {form.confirmPassword && form.password === form.confirmPassword && (
                      <p className="mt-2 text-emerald-300 text-sm flex items-center gap-1">
                        <span>✅</span> Password cocok
                      </p>
                    )}
                  </div>

                  {/* Terms & Conditions */}
                  <div className="flex items-start gap-3 p-3 bg-white/5 rounded-xl">
                    <input
                      type="checkbox"
                      id="terms"
                      required
                      disabled={isLoading}
                      className="mt-1"
                    />
                    <label htmlFor="terms" className="text-white/70 text-sm">
                      Saya setuju dengan{' '}
                      <button type="button" className="text-indigo-300 hover:text-indigo-200 underline">
                        Syarat & Ketentuan
                      </button>
                      {' '}dan{' '}
                      <button type="button" className="text-indigo-300 hover:text-indigo-200 underline">
                        Kebijakan Privasi
                      </button>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl blur opacity-30 group-hover:opacity-50 transition duration-500"></div>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className={`relative w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 ${
                        isLoading ? 'opacity-90 cursor-wait' : 'hover:scale-[1.02] active:scale-95'
                      }`}
                    >
                      {isLoading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Membuat Akun...
                        </>
                      ) : (
                        <>
                          <span className="text-lg">🚀</span>
                          Daftar Sekarang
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

                {/* Back to Login */}
                <div className="text-center">
                  <p className="text-white/70 text-sm mb-3">
                    Sudah punya akun? Kembali ke halaman login
                  </p>
                  <button
                    type="button"
                    onClick={handleBackToLogin}
                    disabled={isLoading}
                    className={`px-6 py-2 bg-gradient-to-r from-transparent to-white/10 border border-white/20 text-white rounded-full hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95 ${
                      isLoading ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>🔙</span>
                      Masuk ke Akun Saya
                    </span>
                  </button>
                </div>

                {/* Registration Benefits */}
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-emerald-400">✨</span>
                      <span className="text-white text-sm font-medium">Akses Lengkap</span>
                    </div>
                    <p className="text-white/50 text-xs">Semua costume tersedia</p>
                  </div>
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-pink-400">❤️</span>
                      <span className="text-white text-sm font-medium">Wishlist</span>
                    </div>
                    <p className="text-white/50 text-xs">Simpan favorit Anda</p>
                  </div>
                </div>
              </>
            ) : (
              /* Success Screen */
              <div className="text-center py-8">
                <div className="inline-block p-6 bg-gradient-to-r from-emerald-500 to-green-600 rounded-3xl shadow-2xl mb-6 animate-bounce">
                  <span className="text-5xl">🎉</span>
                </div>
                <h2 className="text-3xl font-bold text-white mb-3">
                  Selamat Bergabung!
                </h2>
                <p className="text-white/70 mb-2">
                  Akun <span className="font-bold text-emerald-300">{form.username}</span> berhasil dibuat
                </p>
                <p className="text-white/60 text-sm mb-8">
                  Anda akan diarahkan ke halaman login dalam beberapa detik...
                </p>
                
                <div className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-white/10 rounded-full">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping"></div>
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" style={{animationDelay: '0.4s'}}></div>
                </div>
              </div>
            )}
          </div>

          {/* Floating Elements */}
          <div className="absolute -top-8 -left-8 w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full animate-bounce-slow"></div>
          <div className="absolute -bottom-8 -right-8 w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full animate-bounce-slow" style={{animationDelay: '1s'}}></div>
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
        
        @keyframes slide-out {
          from {
            opacity: 1;
            transform: translateX(0);
          }
          to {
            opacity: 0;
            transform: translateX(100%);
          }
        }
        
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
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
            transform: translate(30px, -30px) rotate(90deg);
          }
          50% {
            transform: translate(0, -60px) rotate(180deg);
          }
          75% {
            transform: translate(-30px, -30px) rotate(270deg);
          }
        }
        
        @keyframes orb-float-reverse {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          25% {
            transform: translate(-30px, 30px) rotate(-90deg);
          }
          50% {
            transform: translate(0, 60px) rotate(-180deg);
          }
          75% {
            transform: translate(30px, 30px) rotate(-270deg);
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
        
        .animate-slide-out {
          animation: slide-out 0.3s ease-out forwards;
        }
        
        .animate-scale-in {
          animation: scale-in 0.5s ease-out;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        
        .animate-slide-in-right {
          animation: slide-in-right 0.4s ease-out;
        }
        
        .animate-orb-float {
          animation: orb-float 25s ease-in-out infinite;
        }
        
        .animate-orb-float-reverse {
          animation: orb-float-reverse 30s ease-in-out infinite;
        }
        
        .glass-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
        }
        
        /* Custom checkbox */
        input[type="checkbox"] {
          accent-color: #8b5cf6;
          width: 18px;
          height: 18px;
          cursor: pointer;
        }
        
        /* Custom input placeholder */
        ::placeholder {
          color: rgba(255, 255, 255, 0.6);
        }
        
        /* Smooth transitions */
        * {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}</style>
    </div>
  );
}