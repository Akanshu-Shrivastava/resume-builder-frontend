import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const EditResume = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  // Fetch resume
  useEffect(() => {
    const fetchResume = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/resume", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const found = res.data.find((r) => r._id === id);
        if (found) setResume(found);
        else navigate("/dashboard");
      } catch (error) {
        console.error(error);
        toast.error("Failed to load resume", { theme: "dark" });
      } finally {
        setLoading(false);
      }
    };
    fetchResume();
  }, []);

  // Generic update for nested fields
  const handleChange = (section, key, value) => {
    setResume({
      ...resume,
      [section]: { ...resume[section], [key]: value },
    });
  };

  // Update array fields (like education, experience)
  const handleArrayChange = (section, index, key, value) => {
    const updated = [...resume[section]];
    updated[index][key] = value;
    setResume({ ...resume, [section]: updated });
  };

  const handleAddItem = (section, newItem) => {
    setResume({ ...resume, [section]: [...resume[section], newItem] });
  };

  const handleGenerateSummary = async () => {
    setGenerating(true);
    try {
      const res = await axios.post(
        "http://localhost:5000/api/resume/generate-summary",
        {
          personalInfo: resume.personalInfo,
          education: resume.education,
          experience: resume.experience,
          skills: resume.skills,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setResume({ ...resume, summary: res.data.autoSummary });
      toast.success("✅ Auto summary generated!", { theme: "dark" });
    } catch {
      toast.error("❌ Failed to generate summary", { theme: "dark" });
    } finally {
      setGenerating(false);
    }
  };

  const handleSave = async () => {
    try {
      await axios.put(`http://localhost:5000/api/resume/${id}`, resume, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("💾 Resume updated!", { theme: "light" });
      setTimeout(() => navigate("/dashboard"), 500);
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to save changes", { theme: "light" });
    }
  };

  if (loading)
    return <div className="text-center text-gray-400 py-20">Loading...</div>;
  if (!resume)
    return <div className="text-center text-gray-400 py-20">Not found.</div>;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <motion.div
        className="max-w-4xl mx-auto bg-gray-800 p-8 rounded-2xl shadow-xl space-y-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl font-bold text-emerald-400 text-center mb-6">
          ✏️ Edit Resume
        </h2>

        {/* 🧍 Personal Info */}
        <section>
          <h3 className="text-xl font-semibold mb-3 text-emerald-400">
            Personal Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {["fullName", "email", "phone", "address", "linkedin", "github"].map((field) => (
              <input
                key={field}
                type="text"
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={resume.personalInfo?.[field] || ""}
                onChange={(e) =>
                  handleChange("personalInfo", field, e.target.value)
                }
                className="w-full bg-gray-700 p-3 rounded focus:ring-2 focus:ring-emerald-400 outline-none"
              />
            ))}
          </div>
        </section>

        {/* 🧠 Summary */}
        <section>
          <h3 className="text-xl font-semibold mb-3 text-emerald-400">Summary</h3>
          <textarea
            value={resume.summary || ""}
            onChange={(e) => setResume({ ...resume, summary: e.target.value })}
            placeholder="Write a brief professional summary..."
            className="w-full bg-gray-700 p-3 rounded h-28 focus:ring-2 focus:ring-emerald-400 outline-none"
          />
          <button
            onClick={handleGenerateSummary}
            disabled={generating}
            className={`mt-3 px-5 py-2 rounded ${
              generating
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-600"
            }`}
          >
            {generating ? "Generating..." : "✨ Auto Generate Summary"}
          </button>
        </section>

        {/* 🎓 Education */}
        <section>
          <h3 className="text-xl font-semibold mb-3 text-emerald-400">
            Education
          </h3>
          {resume.education?.map((edu, i) => (
            <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {["degree", "institution", "year", "gpa"].map((field) => (
                <input
                  key={field}
                  type="text"
                  placeholder={field}
                  value={edu[field] || ""}
                  onChange={(e) =>
                    handleArrayChange("education", i, field, e.target.value)
                  }
                  className="w-full bg-gray-700 p-3 rounded focus:ring-2 focus:ring-emerald-400 outline-none"
                />
              ))}
            </div>
          ))}
          <button
            onClick={() =>
              handleAddItem("education", {
                degree: "",
                institution: "",
                year: "",
                gpa: "",
              })
            }
            className="text-sm text-blue-400 hover:text-blue-500"
          >
            ➕ Add Education
          </button>
        </section>

        {/* 💼 Experience */}
        <section>
          <h3 className="text-xl font-semibold mb-3 text-emerald-400">
            Experience
          </h3>
          {resume.experience?.map((exp, i) => (
            <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {["jobTitle", "company", "startDate", "endDate", "description"].map(
                (field) => (
                  <input
                    key={field}
                    type="text"
                    placeholder={field}
                    value={exp[field] || ""}
                    onChange={(e) =>
                      handleArrayChange("experience", i, field, e.target.value)
                    }
                    className="w-full bg-gray-700 p-3 rounded focus:ring-2 focus:ring-emerald-400 outline-none"
                  />
                )
              )}
            </div>
          ))}
          <button
            onClick={() =>
              handleAddItem("experience", {
                jobTitle: "",
                company: "",
                startDate: "",
                endDate: "",
                description: "",
              })
            }
            className="text-sm text-blue-400 hover:text-blue-500"
          >
            ➕ Add Experience
          </button>
        </section>

        {/* 🧩 Skills */}
        <section>
          <h3 className="text-xl font-semibold mb-3 text-emerald-400">
            Skills (comma separated)
          </h3>
          <input
            type="text"
            value={resume.skills?.join(", ") || ""}
            onChange={(e) =>
              setResume({ ...resume, skills: e.target.value.split(",") })
            }
            placeholder="e.g. JavaScript, React, Node.js"
            className="w-full bg-gray-700 p-3 rounded focus:ring-2 focus:ring-emerald-400 outline-none"
          />
        </section>

        {/* 📜 Certifications */}
        <section>
          <h3 className="text-xl font-semibold mb-3 text-emerald-400">
            Certifications
          </h3>
          <textarea
            value={resume.certifications?.join("\n") || ""}
            onChange={(e) =>
              setResume({ ...resume, certifications: e.target.value.split("\n") })
            }
            placeholder="Enter each certification on a new line"
            className="w-full bg-gray-700 p-3 rounded h-24 focus:ring-2 focus:ring-emerald-400 outline-none"
          />
        </section>

        {/* 🌐 Additional Info */}
        <section>
          <h3 className="text-xl font-semibold mb-3 text-emerald-400">
            Additional Info
          </h3>
          <input
            type="text"
            placeholder="Hobbies (comma separated)"
            value={resume.additionalInfo?.hobbies?.join(", ") || ""}
            onChange={(e) =>
              setResume({
                ...resume,
                additionalInfo: {
                  ...resume.additionalInfo,
                  hobbies: e.target.value.split(","),
                },
              })
            }
            className="w-full bg-gray-700 p-3 rounded mb-3 focus:ring-2 focus:ring-emerald-400 outline-none"
          />
          <input
            type="text"
            placeholder="Languages (comma separated)"
            value={resume.additionalInfo?.languages?.join(", ") || ""}
            onChange={(e) =>
              setResume({
                ...resume,
                additionalInfo: {
                  ...resume.additionalInfo,
                  languages: e.target.value.split(","),
                },
              })
            }
            className="w-full bg-gray-700 p-3 rounded focus:ring-2 focus:ring-emerald-400 outline-none"
          />
        </section>

        {/* 💾 Save */}
        <div className="text-center pt-6">
          <motion.button
            onClick={handleSave}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-emerald-500 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-600 transition-all"
          >
            💾 Save All Changes
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default EditResume;
