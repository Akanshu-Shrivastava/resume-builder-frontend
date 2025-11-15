import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react'; // Using lucide-react for the icon

// Helper component for the animated title background glow
const TitleGlow = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    {/* Animated radial gradient for a subtle glow effect */}
    <div className="w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl opacity-50 animate-pulse-slow"></div>
  </div>
);

// Add custom animation utilities via inline style block
// This is necessary because we must keep all styles within the single file.
const style = `
@keyframes bounce-once {
  0%, 100% { transform: translateY(0); }
  25% { transform: translateY(-5px); }
  50% { transform: translateY(0); }
  75% { transform: translateY(-2px); }
}
.animate-bounceOnce {
  animation: bounce-once 1.5s ease-out 1;
}

@keyframes pulse-slow {
  0%, 100% { opacity: 0.5; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(1.05); }
}
.animate-pulse-slow {
  animation: pulse-slow 8s infinite ease-in-out;
}
`;

const Home = () => {
  return (
    <>
      {/* Inject custom CSS animations */}
      <style>{style}</style>
      
      <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center relative overflow-hidden p-4 sm:p-8">
        
        {/* Animated background glow element */}
        <TitleGlow />

        {/* Main Content Area */}
        <div className="relative z-10 max-w-4xl w-full text-center">

          {/* Icon */}
          <Sparkles className="mx-auto w-12 h-12 text-emerald-400 mb-4" />

          {/* App Title */}
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 leading-tight tracking-tighter drop-shadow-lg animate-bounceOnce">
            <span className="text-emerald-400">Pinnacle</span> Resume Builder
          </h1>

          {/* Tagline */}
          <p className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 font-light">
            Craft your professional narrative. Build, manage, and export your next career-defining document effortlessly.
          </p>

          {/* Buttons - Responsive stack on small screens */}
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            
            {/* Login Button (Primary CTA) */}
            <Link
              to="/login"
              className="group relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-medium text-white transition duration-300 ease-out border-2 border-emerald-500 rounded-full shadow-lg shadow-emerald-500/50 hover:shadow-emerald-400/70"
            >
              <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-emerald-500 group-hover:translate-x-0 ease"></span>
              <span className="relative z-10 group-hover:text-black transition duration-300">
                Start Building →
              </span>
            </Link>
            
            {/* Register Button (Secondary CTA) */}
            <Link
              to="/register"
              className="px-8 py-3 text-lg font-medium text-emerald-400 transition-colors duration-300 bg-gray-800 rounded-full border border-gray-700 hover:bg-emerald-500 hover:text-black shadow-md hover:shadow-lg hover:shadow-emerald-500/20"
            >
              Create Account
            </Link>
          </div>
        </div>

        {/* Footer Accent */}
        <div className="absolute bottom-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>
      </div>
    </>
  );
};

export default Home;