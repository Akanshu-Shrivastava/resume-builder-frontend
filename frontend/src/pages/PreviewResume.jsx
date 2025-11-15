import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const PreviewResume = () => {
  const { id } = useParams();
  const [resume, setResume] = useState(null);
  const resumeRef = useRef();
  const token = localStorage.getItem("token");

  // Fetch Resume Data
  useEffect(() => {
    const fetchResume = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/resume/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setResume(response.data);
        toast.success("✅ Resume loaded successfully!", { theme: "dark" });
      } catch (error) {
        console.error("Error fetching resume:", error);
        toast.error("❌ Failed to load resume.", { theme: "dark" });
      }
    };
    fetchResume();
  }, [id, token]);

  // Download as PDF
  const handleDownloadPDF = async () => {
    if (!resume) return;
    toast.info("🎨 Creating your beautifully styled PDF...", { theme: "dark" });
  
    const tempDiv = document.createElement("div");
    tempDiv.style.background = "#f9fafb";
    tempDiv.style.color = "#222";
    tempDiv.style.padding = "50px 60px";
    tempDiv.style.width = "850px";
    tempDiv.style.fontFamily = "'Poppins', Arial, sans-serif";
    tempDiv.style.lineHeight = "1.7";
    tempDiv.style.letterSpacing = "0.2px";
    tempDiv.style.borderLeft = "6px solid #0ea5e9";
    tempDiv.style.boxSizing = "border-box";
  
    const section = (icon, title, content) => `
      <section style="margin-bottom: 35px;">
        <h2 style="
          display: flex;
          align-items: center;
          font-size: 18px;
          font-weight: 600;
          color: #0ea5e9;
          border-bottom: 2px solid #e5e7eb;
          padding-bottom: 4px;
          margin-bottom: 10px;
        ">
          <span style="margin-right:8px;">${icon}</span> ${title}
        </h2>
        ${content}
      </section>
    `;
  
    tempDiv.innerHTML = `
      <!-- Header -->
      <div style="text-align:center; margin-bottom: 30px;">
        <h1 style="font-size: 30px; font-weight: 700; color: #0ea5e9; margin-bottom: 5px; text-transform: uppercase; letter-spacing: 1px;">
          ${resume.personalInfo?.fullName ||
            `${resume.personalInfo?.firstName || ""} ${resume.personalInfo?.lastName || ""}` ||
            "Unnamed Candidate"}
        </h1>
        <p style="font-size: 13px; color: #555;">
          ${resume.personalInfo?.email || ""} | ${resume.personalInfo?.phone || ""}
        </p>
        ${
          resume.personalInfo?.linkedin || resume.personalInfo?.github
            ? `<p style="font-size: 12px; color: #777;">
                ${resume.personalInfo?.linkedin ? `<span>🔗 ${resume.personalInfo.linkedin}</span>` : ""}
                ${resume.personalInfo?.github ? `<span style="margin-left:10px;">💻 ${resume.personalInfo.github}</span>` : ""}
              </p>`
            : ""
        }
      </div>
  
      ${
        resume.summary
          ? section(
              "💼",
              "Professional Summary",
              `<p style="font-size: 14px; color: #333; text-align: justify; background:#f1f5f9; padding:10px 15px; border-radius:8px; border-left:4px solid #0ea5e9;">
                ${resume.summary}
              </p>`
            )
          : ""
      }
  
      ${section(
        "🎓",
        "Education",
        (resume.education || [])
          .map(
            (edu) => `
          <div style="margin-bottom: 10px;">
            <div style="display:flex; justify-content:space-between; font-weight:600; color:#111;">
              <span>${edu.degree || ""} - ${edu.institution || ""}</span>
              <span style="color:#666;">${edu.year || ""}</span>
            </div>
            ${edu.gpa ? `<p style="font-size: 13px; color:#777;">GPA: ${edu.gpa}</p>` : ""}
          </div>`
          )
          .join("") || "<p style='color:#777;'>No education added.</p>"
      )}
  
      ${section(
        "💼",
        "Experience",
        (resume.experience || [])
          .map(
            (exp) => `
          <div style="margin-bottom: 15px;">
            <div style="display:flex; justify-content:space-between; font-weight:600; color:#111;">
              <span>${exp.jobTitle || ""} - ${exp.company || ""}</span>
              <span style="color:#666;">${exp.startDate || ""} - ${exp.endDate || "Present"}</span>
            </div>
            <p style="font-size: 14px; color:#333; margin-top: 4px; background:#f8fafc; padding:8px 10px; border-radius:6px;">
              ${exp.description || ""}
            </p>
          </div>`
          )
          .join("") || "<p style='color:#777;'>No experience added.</p>"
      )}
  
      ${section(
        "🚀",
        "Projects",
        (resume.projects || [])
          .map(
            (proj) => `
          <div style="margin-bottom: 10px;">
            <strong style="font-size:15px; color:#111;">${proj.title || ""}</strong><br/>
            <p style="font-size:14px; color:#333; margin:4px 0;">${proj.description || ""}</p>
            <em style="font-size:13px; color:#555;">${proj.technologies?.join(", ") || ""}</em>
          </div>`
          )
          .join("") || "<p style='color:#777;'>No projects added.</p>"
      )}
  
      ${section(
        "🧩",
        "Skills",
        `<div style="display:flex; flex-wrap:wrap; gap:8px;">
          ${(resume.skills || [])
            .map(
              (skill) =>
                `<span style="background:#e0f2fe; color:#0369a1; padding:6px 10px; border-radius:20px; font-size:13px;">
                  ${skill}
                </span>`
            )
            .join("") || "<p style='color:#777;'>No skills added.</p>"}
        </div>`
      )}
  
      ${section(
        "📜",
        "Certifications",
        (resume.certifications || []).length
          ? `<ul style="margin:0; padding-left:20px; color:#333;">
              ${resume.certifications.map((c) => `<li style="margin-bottom:4px;">${c}</li>`).join("")}
            </ul>`
          : "<p style='color:#777;'>No certifications added.</p>"
      )}
  
      ${section(
        "🌐",
        "Additional Information",
        `
        <p style="margin-bottom:6px;"><strong>Hobbies:</strong> ${resume.additionalInfo?.hobbies?.join(", ") || "N/A"}</p>
        <p><strong>Languages:</strong> ${resume.additionalInfo?.languages?.join(", ") || "N/A"}</p>
        `
      )}
    `;
  
    document.body.appendChild(tempDiv);
  
    try {
      const canvas = await html2canvas(tempDiv, {
        scale: 2,
        backgroundColor: "#ffffff",
        useCORS: true,
      });
  
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${resume.personalInfo?.fullName || "Resume"}.pdf`);
  
      toast.success("✅ Elegant PDF downloaded successfully!", { theme: "dark" });
    } catch (error) {
      console.error("PDF generation error:", error);
      toast.error("❌ PDF download failed.", { theme: "dark" });
    } finally {
      document.body.removeChild(tempDiv);
    }
  };
  

  if (!resume)
    return (
      <div className="text-center text-gray-400 py-20">Loading resume...</div>
    );

  const {
    personalInfo,
    summary,
    education,
    experience,
    skills,
    projects,
    achievements,
    certifications,
    additionalInfo,
  } = resume;

  return (
    <div className="relative bg-gray-900 text-white min-h-screen overflow-hidden">
      {/* Background Animation */}
      <motion.div
        className="absolute inset-0 z-0 bg-linear-to-r from-emerald-600/30 via-blue-700/20 to-purple-800/30 blur-3xl"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
        transition={{ duration: 15, ease: "linear", repeat: Infinity }}
        style={{ backgroundSize: "400% 400%" }}
      />

      {/* Resume Container */}
      <motion.div
        className="relative z-10 p-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-emerald-400">
            Resume Preview 📃
          </h2>
          <motion.button
            onClick={handleDownloadPDF}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-emerald-500 px-4 py-2 rounded-lg hover:bg-emerald-600 transition"
          >
            Download as PDF
          </motion.button>
        </div>

        {/* Resume Content */}
        <motion.div
          ref={resumeRef}
          className="bg-gray-800 p-8 rounded-2xl shadow-2xl max-w-4xl mx-auto text-gray-200"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Personal Info */}
          <div className="text-center border-b border-gray-700 pb-4 mb-6">
            <h1 className="text-3xl font-semibold text-white">
              {personalInfo?.fullName ||
                `${personalInfo?.firstName || ""} ${
                  personalInfo?.lastName || ""
                }`}
            </h1>

            <p className="text-gray-400">
              {personalInfo?.email} | {personalInfo?.phone}
            </p>
            {personalInfo?.address && (
              <p className="text-gray-400">{personalInfo.address}</p>
            )}
            {(personalInfo?.linkedin || personalInfo?.github) && (
              <div className="flex justify-center gap-4 mt-2 text-sm text-emerald-400">
                {personalInfo.linkedin && (
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                  </a>
                )}
                {personalInfo.github && (
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Summary */}
          {summary && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-emerald-400 border-b border-emerald-600 pb-1 mb-2">
                Professional Summary
              </h3>
              <p className="text-gray-300">{summary}</p>
            </div>
          )}

          {/* Education */}
          {education?.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-emerald-400 border-b border-emerald-600 pb-1 mb-2">
                Education
              </h3>
              <ul className="list-disc ml-6 space-y-1">
                {education.map((edu, idx) => (
                  <li key={idx}>
                    <span className="font-medium">{edu.degree}</span> —{" "}
                    {edu.institution}
                    {edu.year && (
                      <span className="text-gray-400"> ({edu.year})</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Experience */}
          {experience?.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-emerald-400 border-b border-emerald-600 pb-1 mb-2">
                Experience
              </h3>
              <ul className="list-disc ml-6 space-y-2">
                {experience.map((exp, idx) => (
                  <li key={idx}>
                    <span className="font-medium">{exp.position}</span> at{" "}
                    <span className="text-gray-300">{exp.company}</span>
                    {exp.duration && (
                      <span className="text-gray-400"> ({exp.duration})</span>
                    )}
                    {exp.description && (
                      <p className="text-gray-400 ml-4">{exp.description}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Projects */}
          {projects?.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-emerald-400 border-b border-emerald-600 pb-1 mb-2">
                Projects
              </h3>
              <ul className="list-disc ml-6 space-y-2">
                {projects.map((proj, idx) => (
                  <li key={idx}>
                    <span className="font-medium">{proj.title}</span>{" "}
                    {proj.link && (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-emerald-400 underline ml-1"
                      >
                        (View)
                      </a>
                    )}
                    {proj.description && (
                      <p className="text-gray-400 ml-4">{proj.description}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Skills */}
          {skills?.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-emerald-400 border-b border-emerald-600 pb-1 mb-2">
                Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="bg-emerald-600/20 text-emerald-300 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Achievements */}
          {achievements?.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-emerald-400 border-b border-emerald-600 pb-1 mb-2">
                Achievements
              </h3>
              <ul className="list-disc ml-6 space-y-1">
                {achievements.map((ach, idx) => (
                  <li key={idx}>{ach}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Certifications */}
          {certifications?.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-emerald-400 border-b border-emerald-600 pb-1 mb-2">
                Certifications
              </h3>
              <ul className="list-disc ml-6 space-y-1">
                {certifications.map((cert, idx) => (
                  <li key={idx}>{cert}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Additional Info */}
          {(additionalInfo?.hobbies?.length > 0 ||
            additionalInfo?.languages?.length > 0) && (
            <div>
              <h3 className="text-xl font-semibold text-emerald-400 border-b border-emerald-600 pb-1 mb-2">
                Additional Information
              </h3>
              {additionalInfo?.hobbies?.length > 0 && (
                <p className="text-gray-300 mb-2">
                  <span className="font-medium text-emerald-300">Hobbies:</span>{" "}
                  {additionalInfo.hobbies.join(", ")}
                </p>
              )}
              {additionalInfo?.languages?.length > 0 && (
                <p className="text-gray-300">
                  <span className="font-medium text-emerald-300">
                    Languages:
                  </span>{" "}
                  {additionalInfo.languages.join(", ")}
                </p>
              )}
            </div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PreviewResume;
