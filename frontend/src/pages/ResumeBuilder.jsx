import { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Plus, Trash2, ChevronLeft, ChevronRight } from "lucide-react";

const ResumeBuilder = () => {
  const [activeSection, setActiveSection] = useState("personalInfo");
  const [isMobile, setIsMobile] = useState(false);
  const [formData, setFormData] = useState({
    personalInfo: { firstName: "", lastName: "", email: "", phone: "" },
    summary: "",
    education: [],
    experience: [],
    skills: [],
    projects: [],
    certifications: [], // ✅ added
    additionalInfo: {
      hobbies: [], // ✅ added
      languages: [] // ✅ added
    },
  });

  const [loading, setLoading] = useState(false);

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // 🧠 Helper functions
  const handleAddField = (section) => {
    const emptyFields = {
      education: { institution: "", degree: "", year: "", percentage: "" },
      experience: { company: "", role: "", duration: "", description: "" },
      skills: { name: "" },
      projects: { title: "", description: "", techStack: "" },
      certifications: "", // ✅ single string
      hobbies: "", // ✅ single string
      languages: "", // ✅ single string
    };

    if (section === "hobbies" || section === "languages") {
      setFormData({
        ...formData,
        additionalInfo: {
          ...formData.additionalInfo,
          [section]: [...formData.additionalInfo[section], emptyFields[section]],
        },
      });
    } else {
      setFormData({
        ...formData,
        [section]: [...formData[section], emptyFields[section]],
      });
    }
  };

  const handleChange = (section, index, e) => {
    const updatedSection = [...formData[section]];
    updatedSection[index][e.target.name] = e.target.value;
    setFormData({ ...formData, [section]: updatedSection });
  };

  const handleSimpleArrayChange = (section, index, e, parent = null) => {
    if (parent) {
      const updated = [...formData.additionalInfo[parent]];
      updated[index] = e.target.value;
      setFormData({
        ...formData,
        additionalInfo: { ...formData.additionalInfo, [parent]: updated },
      });
    } else {
      const updated = [...formData[section]];
      updated[index] = e.target.value;
      setFormData({ ...formData, [section]: updated });
    }
  };

  const handleRemove = (section, index, parent = null) => {
    if (parent) {
      const updated = [...formData.additionalInfo[parent]];
      updated.splice(index, 1);
      setFormData({
        ...formData,
        additionalInfo: { ...formData.additionalInfo, [parent]: updated },
      });
    } else {
      const updated = [...formData[section]];
      updated.splice(index, 1);
      setFormData({ ...formData, [section]: updated });
    }
  };

  const handlePersonalChange = (e) => {
    setFormData({
      ...formData,
      personalInfo: { ...formData.personalInfo, [e.target.name]: e.target.value },
    });
  };

  const handleSummaryChange = (e) => {
    setFormData({ ...formData, summary: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
  
      // 🧩 Convert skills objects to string array
      const formattedData = {
        ...formData,
        personalInfo: {
          ...formData.personalInfo,
          fullName: `${formData.personalInfo.firstName} ${formData.personalInfo.lastName}`.trim(),
        },
        skills: Array.isArray(formData.skills)
          ? formData.skills.map((skill) =>
              typeof skill === "string" ? skill : skill.name
            )
          : [],
      };
  
      await axios.post("http://localhost:5000/api/resume", formattedData, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
  
      toast.success("✅ Resume saved successfully!");
    } catch (err) {
      toast.error("❌ Failed to save resume.");
      console.error("Resume submission error:", err);
    } finally {
      setLoading(false);
    }
  };
  
  // 🎨 Section buttons
  const sections = [
    { key: "personalInfo", label: "Personal Info" },
    { key: "summary", label: "Summary" },
    { key: "education", label: "Education" },
    { key: "experience", label: "Experience" },
    { key: "skills", label: "Skills" },
    { key: "projects", label: "Projects" },
    { key: "certifications", label: "Certifications" }, // ✅
    { key: "hobbies", label: "Hobbies" }, // ✅
    { key: "languages", label: "Languages" }, // ✅
  ];

  // Navigation functions for mobile
  const goToNextSection = () => {
    const currentIndex = sections.findIndex(section => section.key === activeSection);
    if (currentIndex < sections.length - 1) {
      setActiveSection(sections[currentIndex + 1].key);
    }
  };

  const goToPrevSection = () => {
    const currentIndex = sections.findIndex(section => section.key === activeSection);
    if (currentIndex > 0) {
      setActiveSection(sections[currentIndex - 1].key);
    }
  };

  const getCurrentSectionIndex = () => {
    return sections.findIndex(section => section.key === activeSection);
  };

  return (
    <div className="relative bg-linear-to-br from-slate-900 via-purple-950 to-black text-white min-h-screen flex flex-col md:flex-row overflow-hidden">
      {/* Desktop Sidebar */}
      {!isMobile && (
        <aside className="relative z-10 w-64 bg-white/10 backdrop-blur-xl border-r border-white/10 p-6">
          <h2 className="text-2xl font-bold mb-6 text-emerald-400">Resume Builder</h2>
          <nav className="space-y-3">
            {sections.map((sec) => (
              <button
                key={sec.key}
                onClick={() => setActiveSection(sec.key)}
                className={`block w-full text-left px-3 py-2 rounded-lg transition ${
                  activeSection === sec.key
                    ? "bg-emerald-500/30 text-emerald-200"
                    : "hover:bg-emerald-500/10"
                }`}
              >
                {sec.label}
              </button>
            ))}
          </nav>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSubmit}
            disabled={loading}
            className="mt-8 w-full py-2.5 bg-linear-to-r from-emerald-500 to-cyan-500 rounded-lg text-white font-semibold shadow-lg shadow-emerald-500/20"
          >
            {loading ? "Saving..." : "Save Resume"}
          </motion.button>
        </aside>
      )}

      {/* Mobile Header */}
      {isMobile && (
        <div className="sticky top-0 z-20 bg-slate-900/90 backdrop-blur-lg border-b border-white/10 p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-emerald-400">Resume Builder</h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSubmit}
              disabled={loading}
              className="px-4 py-2 bg-linear-to-r from-emerald-500 to-cyan-500 rounded-lg text-white font-semibold text-sm"
            >
              {loading ? "Saving..." : "Save"}
            </motion.button>
          </div>
          
          {/* Mobile Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={goToPrevSection}
              disabled={getCurrentSectionIndex() === 0}
              className={`flex items-center px-3 py-2 rounded-lg transition ${
                getCurrentSectionIndex() === 0 
                  ? "text-gray-500 cursor-not-allowed" 
                  : "text-emerald-400 hover:bg-emerald-500/10"
              }`}
            >
              <ChevronLeft size={20} className="mr-1" />
              Back
            </button>

            <span className="text-sm text-gray-300 px-3 py-1 bg-white/5 rounded-full">
              {getCurrentSectionIndex() + 1} of {sections.length}
            </span>

            <button
              onClick={goToNextSection}
              disabled={getCurrentSectionIndex() === sections.length - 1}
              className={`flex items-center px-3 py-2 rounded-lg transition ${
                getCurrentSectionIndex() === sections.length - 1
                  ? "text-gray-500 cursor-not-allowed" 
                  : "text-emerald-400 hover:bg-emerald-500/10"
              }`}
            >
              Next
              <ChevronRight size={20} className="ml-1" />
            </button>
          </div>

          {/* Mobile Section Indicator */}
          <div className="mt-3">
            <div className="text-xs text-emerald-300 font-medium mb-1">
              {sections.find(sec => sec.key === activeSection)?.label}
            </div>
            <div className="w-full bg-white/10 rounded-full h-1">
              <div 
                className="bg-emerald-500 h-1 rounded-full transition-all duration-300"
                style={{ 
                  width: `${((getCurrentSectionIndex() + 1) / sections.length) * 100}%` 
                }}
              />
            </div>
          </div>
        </div>
      )}

      <main className={`relative z-10 flex-1 p-4 md:p-10 ${isMobile ? 'grid grid-cols-1' : 'grid grid-cols-2'} gap-4 md:gap-10`}>
        {/* Left Form */}
        <motion.div className="bg-white/10 p-4 md:p-6 rounded-2xl backdrop-blur-lg border border-white/10 overflow-y-auto max-h-[70vh] md:max-h-[80vh]">
          <AnimatePresence mode="wait">
            {/* Default sections */}
            {["personalInfo", "summary", "education", "experience", "skills", "projects"].map(
              (section) =>
                activeSection === section && (
                  <motion.div key={section} className="space-y-4 md:space-y-6">
                    {section === "personalInfo" &&
                      Object.keys(formData.personalInfo).map((field) => (
                        <div key={field}>
                          <label className="block text-sm text-gray-300 mb-1 capitalize">
                            {field.replace(/([A-Z])/g, ' $1').trim()}
                          </label>
                          <input
                            type="text"
                            name={field}
                            value={formData.personalInfo[field]}
                            onChange={handlePersonalChange}
                            className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2 text-gray-100 text-sm md:text-base"
                            placeholder={`Enter your ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`}
                          />
                        </div>
                      ))}

                    {section === "summary" && (
                      <div>
                        <label className="block text-sm text-gray-300 mb-1">Professional Summary</label>
                        <textarea
                          name="summary"
                          value={formData.summary}
                          onChange={handleSummaryChange}
                          className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-2 text-gray-100 min-h-[120px] text-sm md:text-base"
                          placeholder="Write a short professional summary..."
                        />
                      </div>
                    )}

                    {["education", "experience", "skills", "projects"].includes(section) &&
                      formData[section].map((entry, index) => (
                        <div
                          key={index}
                          className="bg-slate-800/40 p-3 md:p-4 rounded-lg border border-slate-700 space-y-2 md:space-y-3 relative"
                        >
                          {Object.keys(entry).map((key) => (
                            <div key={key}>
                              <label className="block text-sm text-gray-300 mb-1 capitalize">
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                              </label>
                              <input
                                type="text"
                                name={key}
                                value={entry[key]}
                                onChange={(e) => handleChange(section, index, e)}
                                className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-3 py-2 text-gray-100 text-sm md:text-base"
                                placeholder={`Enter ${key.replace(/([A-Z])/g, ' $1').toLowerCase()}`}
                              />
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => handleRemove(section, index)}
                            className="absolute top-2 right-2 text-red-400 hover:text-red-300"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                    {["education", "experience", "skills", "projects"].includes(section) && (
                      <button
                        type="button"
                        onClick={() => handleAddField(section)}
                        className="flex items-center text-emerald-400 hover:text-emerald-300 text-sm md:text-base"
                      >
                        <Plus className="mr-2" size={16} /> Add {section}
                      </button>
                    )}
                  </motion.div>
                )
            )}

            {/* Certifications / Hobbies / Languages */}
            {["certifications", "hobbies", "languages"].map(
              (section) =>
                activeSection === section && (
                  <motion.div key={section} className="space-y-4">
                    <h3 className="text-lg font-semibold text-emerald-400 mb-3">
                      {section.charAt(0).toUpperCase() + section.slice(1)}
                    </h3>
                    {(section === "hobbies" || section === "languages"
                      ? formData.additionalInfo[section]
                      : formData[section]
                    ).map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 bg-slate-800/40 p-3 rounded-lg border border-slate-700"
                      >
                        <input
                          type="text"
                          value={item}
                          onChange={(e) =>
                            handleSimpleArrayChange(section, index, e, section === "hobbies" || section === "languages" ? section : null)
                          }
                          className="flex-1 bg-slate-900/50 border border-slate-700 rounded-lg px-3 py-2 text-gray-100 text-sm md:text-base"
                          placeholder={`Add ${section.slice(0, -1)}`}
                        />
                        <button
                          onClick={() => handleRemove(section, index, section === "hobbies" || section === "languages" ? section : null)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => handleAddField(section)}
                      className="flex items-center text-emerald-400 hover:text-emerald-300 text-sm md:text-base"
                    >
                      <Plus className="mr-2" size={16} /> Add {section.slice(0, -1)}
                    </button>
                  </motion.div>
                )
            )}
          </AnimatePresence>
        </motion.div>

        {/* Right Live Preview - Hidden on mobile if needed, or keep as single column */}
        {!isMobile && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/10 p-6 rounded-2xl backdrop-blur-lg border border-white/10 overflow-y-auto max-h-[80vh]"
          >
            <h2 className="text-2xl font-bold text-emerald-400 mb-4">Live Preview</h2>
            <pre className="text-gray-300 text-sm whitespace-pre-wrap">
              {JSON.stringify(formData, null, 2)}
            </pre>
          </motion.div>
        )}
      </main>
      <ToastContainer position="top-right" autoClose={2500} theme="dark" />
    </div>
  );
};

export default ResumeBuilder;