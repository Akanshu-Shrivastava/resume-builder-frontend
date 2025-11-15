import { useState } from "react";
import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import { LogOut, FileText, Home, Menu, X } from "lucide-react"; // Import Menu and X icons
import { motion, AnimatePresence } from "framer-motion"; // Import AnimatePresence
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const DashboardLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // State for mobile sidebar

  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.success("👋 Logged out successfully!");
    setTimeout(() => navigate("/login"), 1000);
  };

  const navItems = [
    { to: "/dashboard", icon: Home, label: "Dashboard" },
    { to: "/dashboard/resume", icon: FileText, label: "Build Resume" },
  ];

  // Component for the navigation links
  const NavLinks = ({ onClick }) => (
    <nav className="space-y-4" onClick={onClick}>
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = item.to === "/dashboard" 
          ? location.pathname === item.to 
          : location.pathname.includes(item.to);

        return (
          <Link
            key={item.to}
            to={item.to}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 ${
              isActive
                ? "bg-emerald-500/20 text-emerald-400"
                : "text-gray-300 hover:bg-gray-800/60 hover:text-emerald-400"
            }`}
          >
            <Icon className="w-5 h-5" /> <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="relative flex min-h-screen bg-gradient-to-br from-gray-900 via-purple-950 to-black text-white overflow-x-hidden">
      {/* 🌌 Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* ... (Your existing animated orbs) ... */}
        <motion.div
          animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-20 w-80 h-80 bg-emerald-500/20 blur-3xl rounded-full"
        />
        <motion.div
          animate={{ y: [0, -25, 0], x: [0, -15, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-32 right-32 w-96 h-96 bg-cyan-500/20 blur-3xl rounded-full"
        />
      </div>

      {/* --- Desktop Sidebar --- */}
      <motion.aside
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="relative z-20 hidden lg:flex w-64 bg-white/10 backdrop-blur-xl border-r border-white/10 p-6 flex-col justify-between shadow-2xl"
      >
        <div>
          <h2 className="text-3xl font-extrabold text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text mb-10">
            Resume System
          </h2>
          <NavLinks />
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogout}
          className="flex items-center justify-center gap-2 text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 transition-all duration-300 rounded-lg py-2 font-semibold"
        >
          <LogOut className="w-5 h-5" /> <span>Logout</span>
        </motion.button>
      </motion.aside>

      {/* --- Mobile Sidebar Drawer (using AnimatePresence) --- */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            />

            {/* Sidebar Drawer */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 left-0 h-full w-64 bg-gray-900 backdrop-blur-xl border-r border-white/10 p-6 flex flex-col justify-between shadow-2xl z-40 lg:hidden"
            >
              <div>
                <div className="flex justify-between items-center mb-10">
                  <h2 className="text-3xl font-extrabold text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text">
                    Resume System
                  </h2>
                  <button onClick={() => setIsSidebarOpen(false)} className="text-white hover:text-red-400 p-1 rounded-full">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <NavLinks onClick={() => setIsSidebarOpen(false)} /> {/* Close sidebar on link click */}
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="flex items-center justify-center gap-2 text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 transition-all duration-300 rounded-lg py-2 font-semibold"
              >
                <LogOut className="w-5 h-5" /> <span>Logout</span>
              </motion.button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* --- Main Content Area --- */}
      <div className="flex-1 flex flex-col relative z-10">
        {/* Mobile Header/Toggle */}
        <header className="lg:hidden sticky top-0 bg-gray-900/90 backdrop-blur-sm border-b border-white/10 p-4 flex justify-between items-center z-20">
          <h1 className="text-xl font-bold text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text">Dashboard</h1>
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="text-white hover:text-emerald-400 p-2 rounded-lg bg-white/5"
          >
            <Menu className="w-6 h-6" />
          </button>
        </header>

        {/* Main Content */}
        <motion.main
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 p-4 sm:p-6 lg:p-10 overflow-y-auto w-full" /* Adjusted padding for responsiveness */
        >
          <Outlet />
        </motion.main>
      </div>

      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        theme="dark"
      />
    </div>
  );
};

export default DashboardLayout;