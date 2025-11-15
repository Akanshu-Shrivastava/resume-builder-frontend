import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../redux/authSlice";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [isFocused, setIsFocused] = useState({ name: false, email: false, password: false });
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(registerUser(formData));
    if (res.meta.requestStatus === "fulfilled") navigate("/dashboard");
  };

  const handleFocus = (field) => setIsFocused({ ...isFocused, [field]: true });
  const handleBlur = (field) => setIsFocused({ ...isFocused, [field]: false });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute -inset-10 opacity-50">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-float-slow"
              style={{
                top: `${20 + i * 30}%`,
                left: `${10 + i * 40}%`,
                animationDelay: `${i * 2}s`,
                animationDuration: `${15 + i * 5}s`
              }}
            >
              <div className="w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
            </div>
          ))}
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-float"
              style={{
                top: `${60 - i * 20}%`,
                right: `${10 + i * 30}%`,
                animationDelay: `${i * 3}s`,
                animationDuration: `${12 + i * 4}s`
              }}
            >
              <div className="w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
            </div>
          ))}
        </div>
      </div>

      {/* Main Register Card */}
      <div className={`relative w-full max-w-md transform transition-all duration-700 ${
        isLoading ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'
      }`}>
        {/* Card Glow Effect */}
        <div className="absolute -inset-4 bg-gradient-to-r from-emerald-400/20 to-cyan-400/20 rounded-3xl blur-xl opacity-75" />
        
        <div className="relative bg-slate-800/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-2xl overflow-hidden">
          {/* Header Section */}
          <div className="p-8 pb-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg transform hover:scale-105 transition-transform duration-300">
                <svg className="w-8 h-8 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                Create Account
              </h1>
              <p className="text-slate-400 text-sm">
                Join us and get started today
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Full Name</label>
                <div className="relative group">
                  <div className={`absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-cyan-400/20 rounded-xl transition-opacity duration-300 ${
                    isFocused.name ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
                  }`} />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    onFocus={() => handleFocus("name")}
                    onBlur={() => handleBlur("name")}
                    className="relative w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-transparent"
                    placeholder="Enter your full name"
                    required
                  />
                  <svg className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-all duration-300 ${
                    isFocused.name ? 'text-emerald-400 scale-110' : 'text-slate-400'
                  }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Email</label>
                <div className="relative group">
                  <div className={`absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-cyan-400/20 rounded-xl transition-opacity duration-300 ${
                    isFocused.email ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
                  }`} />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    onFocus={() => handleFocus("email")}
                    onBlur={() => handleBlur("email")}
                    className="relative w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-transparent"
                    placeholder="Enter your email"
                    required
                  />
                  <svg className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-all duration-300 ${
                    isFocused.email ? 'text-emerald-400 scale-110' : 'text-slate-400'
                  }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Password</label>
                <div className="relative group">
                  <div className={`absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-cyan-400/20 rounded-xl transition-opacity duration-300 ${
                    isFocused.password ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
                  }`} />
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    onFocus={() => handleFocus("password")}
                    onBlur={() => handleBlur("password")}
                    className="relative w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-slate-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-transparent"
                    placeholder="Create a password"
                    required
                  />
                  <svg className={`absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-all duration-300 ${
                    isFocused.password ? 'text-emerald-400 scale-110' : 'text-slate-400'
                  }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="flex items-center space-x-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg animate-pulse">
                  <svg className="w-4 h-4 text-red-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 px-4 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                  loading 
                    ? "bg-slate-600 cursor-not-allowed" 
                    : "bg-gradient-to-r from-emerald-400 to-cyan-400 hover:shadow-lg hover:shadow-emerald-400/25"
                } focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:ring-offset-2 focus:ring-offset-slate-800`}
              >
                {loading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Creating Account...</span>
                  </div>
                ) : (
                  "Create Account"
                )}
              </button>
            </form>
          </div>

          {/* Footer */}
          <div className="px-8 py-6 bg-slate-800/50 border-t border-slate-700/50">
            <p className="text-center text-slate-400 text-sm">
              Already have an account?{" "}
              <Link 
                to="/login" 
                className="text-emerald-400 hover:text-cyan-400 font-medium transition-colors duration-300 hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Add custom styles for animations */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-30px) scale(1.1); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Register;