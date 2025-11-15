import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion, AnimatePresence } from "framer-motion";

const Dashboard = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    resume: null,
  });
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // ✅ Fetch resumes
  const fetchResumes = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/resume", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setResumes(
        Array.isArray(response.data) ? response.data : [response.data]
      );
    } catch (error) {
      console.error("Error fetching resumes:", error);
      toast.error("Failed to fetch resumes. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  // 🗑 Open delete confirmation modal
  const handleDeleteClick = (resume) => {
    setDeleteModal({ isOpen: true, resume });
  };

  // ✅ Confirm deletion
  const confirmDelete = async () => {
    if (!deleteModal.resume) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/resume/${deleteModal.resume._id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("Resume deleted successfully!");
      fetchResumes(); // refresh list
    } catch (error) {
      console.error("Error deleting resume:", error);
      toast.error("Failed to delete resume.");
    } finally {
      setDeleteModal({ isOpen: false, resume: null });
    }
  };

  // ❌ Cancel deletion
  const cancelDelete = () => {
    setDeleteModal({ isOpen: false, resume: null });
  };

  // ✏️ Edit resume
  const handleEdit = (id) => navigate(`/edit-resume/${id}`);

  // 👁 Preview resume
  const handlePreview = (id) => navigate(`/preview/${id}`);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-slate-900 via-purple-950 to-slate-900 text-white relative overflow-hidden">
        {/* Animated background particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-linear-to-r from-emerald-400/30 to-cyan-400/30"
              style={{
                width: Math.random() * 20 + 5,
                height: Math.random() * 20 + 5,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, 15, 0],
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="w-16 h-16 border-4 border-emerald-400 border-t-transparent rounded-full mb-4 relative z-10"
        ></motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-gray-300 text-lg relative z-10"
        >
          Loading your resumes...
        </motion.p>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-linear-to-br from-slate-900 via-purple-950 to-slate-900 text-white overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Main floating orbs */}
        <motion.div
          animate={{
            y: [0, 40, 0],
            x: [0, 20, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 w-80 h-80 bg-purple-600/15 blur-3xl rounded-full"
        />
        <motion.div
          animate={{
            y: [0, -40, 0],
            x: [0, -20, 0],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 -right-20 w-96 h-96 bg-emerald-500/15 blur-3xl rounded-full"
        />

        {/* Additional floating elements */}
        <motion.div
          animate={{
            y: [0, 60, 0],
            x: [0, -30, 0],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-1/4 w-48 h-48 bg-cyan-400/10 blur-2xl rounded-full"
        />

        {/* Animated grid pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-12 gap-4 h-full w-full">
            {[...Array(48)].map((_, i) => (
              <motion.div
                key={i}
                className="border-l border-t border-white/20 h-full"
                animate={{
                  opacity: [0.1, 0.3, 0.1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: (i % 12) * 0.2,
                }}
              />
            ))}
          </div>
        </div>

        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/10"
            style={{
              width: Math.random() * 6 + 2,
              height: Math.random() * 6 + 2,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12"
        >
          <div className="text-center sm:text-left">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black bg-linear-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4"
            >
              Your Resumes
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-gray-400 text-lg sm:text-xl max-w-2xl"
            >
              Manage, preview, and edit your professional resumes in one place
            </motion.p>
          </div>
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 30px rgba(16, 185, 129, 0.4)",
            }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/dashboard/resume")}
            className="w-full sm:w-auto bg-linear-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-emerald-500/25 transition-all duration-300 border border-emerald-400/30"
          >
            <span className="flex items-center justify-center gap-2">
              <motion.span
                animate={{ rotate: [0, 180, 360] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-xl"
              >
                +
              </motion.span>
              Create New Resume
            </span>
          </motion.button>
        </motion.div>

        {/* Resume Grid */}
        {resumes.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 sm:p-12 text-center shadow-2xl hover:shadow-emerald-500/10 transition-all duration-500"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="text-6xl mb-6"
            >
              📄
            </motion.div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              No Resumes Yet
            </h3>
            <p className="text-gray-400 mb-8 max-w-md mx-auto text-lg leading-relaxed">
              Start building your professional resume to showcase your skills
              and experience to potential employers around the world.
            </p>
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 25px rgba(16, 185, 129, 0.3)",
              }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/dashboard/resume")}
              className="bg-linear-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg"
            >
              Create Your First Resume
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {resumes.map((resume, index) => (
              <motion.div
                key={resume._id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  transition: { duration: 0.3 },
                }}
                className="group relative bg-linear-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 rounded-2xl p-6 shadow-2xl hover:shadow-emerald-500/20 hover:border-emerald-400/40 transition-all duration-500 overflow-hidden flex flex-col h-full"
              >
                {/* Card background gradient overlay */}
                <div className="absolute inset-0 bg-linear-to-br from-emerald-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 flex flex-col flex-1">
                  {/* Header Section */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-bold text-transparent bg-linear-to-r from-emerald-300 to-cyan-300 bg-clip-text mb-2 truncate">
                        {resume.personalInfo?.fullName || "Unnamed Resume"}
                      </h3>

                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                        {resume.personalInfo?.title || "Professional Resume"}
                      </p>
                    </div>
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      className="text-2xl opacity-60 group-hover:opacity-100 shrink-0 ml-3"
                    >
                      📄
                    </motion.div>
                  </div>

                  {/* Info Section */}
                  <div className="space-y-3 text-sm mb-6 flex-1">
                    <div className="flex items-center gap-3 text-gray-300">
                      <span className="text-emerald-400">✉️</span>
                      <span className="truncate">
                        {resume.personalInfo?.email || "N/A"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300">
                      <span className="text-cyan-400">📱</span>
                      <span className="truncate">
                        {resume.personalInfo?.phone || "N/A"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300">
                      <span className="text-purple-400">⚡</span>
                      <span>
                        <strong className="text-white">
                          {resume.skills?.length || 0}
                        </strong>{" "}
                        skills
                      </span>
                    </div>
                  </div>

                  {/* Buttons Section - Fixed to stay inside card */}
                  <div className="flex justify-between items-center gap-2 mt-auto pt-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleEdit(resume._id)}
                      className="flex-1 px-3 py-2 rounded-lg bg-yellow-500/10 text-yellow-400 border border-yellow-400/30 hover:bg-yellow-400/20 transition-all duration-300 text-sm font-semibold flex items-center justify-center gap-1 min-w-0"
                    >
                      <span className="text-xs">✏️</span>
                      {/* <span className="truncate">Edit</span> */}
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handlePreview(resume._id)}
                      className="flex-1 px-3 py-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-400/30 hover:bg-blue-400/20 transition-all duration-300 text-sm font-semibold flex items-center justify-center gap-1 min-w-0"
                    >
                      <span className="text-xs">👁</span>
                      {/* <span className="truncate">Preview</span> */}
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDeleteClick(resume)}
                      className="flex-1 px-3 py-2 rounded-lg bg-red-500/10 text-red-400 border border-red-400/30 hover:bg-red-400/20 transition-all duration-300 text-sm font-semibold flex items-center justify-center gap-1 min-w-0"
                    >
                      <span className="text-xs">🗑</span>
                      {/* <span className="truncate">Delete</span> */}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteModal.isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-xl z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-linear-to-br from-slate-800 to-slate-900 border border-white/20 rounded-3xl p-8 max-w-md w-full mx-auto shadow-2xl"
            >
              {/* Warning Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, type: "spring" }}
                className="flex justify-center mb-6"
              >
                <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center border border-red-400/30">
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, -5, 5, 0],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-3xl"
                  >
                    ⚠️
                  </motion.div>
                </div>
              </motion.div>

              {/* Modal Content */}
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-3">
                  Delete Resume?
                </h3>
                <p className="text-gray-300 mb-2">
                  Are you sure you want to delete the resume for
                </p>
                <p className="text-xl font-semibold text-red-400 mb-2">
                  {deleteModal.resume?.personalInfo?.firstName}{" "}
                  {deleteModal.resume?.personalInfo?.lastName}
                </p>
                <p className="text-gray-400 text-sm mb-6">
                  This action cannot be undone and all data will be permanently
                  lost.
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={cancelDelete}
                    className="flex-1 px-6 py-3 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-semibold transition-all duration-300 border border-slate-600"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{
                      scale: 1.03,
                      boxShadow: "0 0 20px rgba(239, 68, 68, 0.4)",
                    }}
                    whileTap={{ scale: 0.97 }}
                    onClick={confirmDelete}
                    className="flex-1 px-6 py-3 rounded-xl bg-linear-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold transition-all duration-300 border border-red-500/30 shadow-lg shadow-red-500/20"
                  >
                    Delete Forever
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        theme="dark"
        toastClassName="bg-slate-800/90 backdrop-blur-xl border border-white/10"
      />
    </div>
  );
};

export default Dashboard;
