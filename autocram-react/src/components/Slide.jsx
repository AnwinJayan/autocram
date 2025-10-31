import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  FiFileText,
  FiBookOpen,
  FiList,
  FiHelpCircle,
  FiChevronRight,
} from "react-icons/fi";

const Slide = ({ section }) => {
  const [activeSection, setActiveSection] = useState("original");

  const sectionTabs = [
    { name: "original", label: "Original", icon: <FiFileText size={18} /> },
    { name: "summary", label: "Summary", icon: <FiBookOpen size={18} /> },
    { name: "keypoints", label: "Key Points", icon: <FiList size={18} /> },
    { name: "questions", label: "Questions", icon: <FiHelpCircle size={18} /> },
  ];

  const getContent = () => {
    switch (activeSection) {
      case "original":
        return section.original || "No content available.";
      case "summary":
        return section.summary || "No summary available.";
      case "keypoints":
        return (
          section.keypoints?.map((k) => `- ${k}`).join("\n\n") ||
          "No key points available."
        );
      case "questions":
        return (
          section.questions?.map((q) => `- ${q}`).join("\n\n") ||
          "No questions available."
        );
      default:
        return "";
    }
  };

  return (
    <div className="w-full h-[70vh] flex items-center justify-center">
      <div className="w-3/4 h-full bg-gray-800 border border-gray-700 rounded-lg shadow-xl flex flex-col transition-all duration-300 hover:shadow-green-500/10">
        {/* Fixed Header Section */}
        <div className="p-6 border-b border-gray-700">
          <h2 className="text-2xl font-semibold mb-4 text-green-400 flex items-center">
            <FiChevronRight className="mr-2" />
            {section.heading}
          </h2>

          {/* Section Navigation Buttons */}
          <div className="flex flex-wrap gap-3">
            {sectionTabs.map(({ name, label, icon }) => (
              <button
                key={name}
                onClick={() => setActiveSection(name)}
                className={`px-4 py-2 flex items-center space-x-2 rounded-md transition-all duration-200 ${
                  activeSection === name
                    ? "bg-green-600 text-white shadow-lg"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                <span
                  className={`transition-transform duration-200 ${
                    activeSection === name ? "scale-110" : ""
                  }`}
                >
                  {icon}
                </span>
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Markdown Content */}
        <div className="pros flex-1 overflow-y-auto p-6 custom-scrollbar bg-gray-900 rounded-b-lg">
          <ReactMarkdown>{getContent()}</ReactMarkdown>
        </div>
      </div>

      {/* Custom styles for the component */}
      <style jsx>{`
        @layer base {
          ul {
            list-style-type: disc;
          }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #1f2937;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #374151;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #22c55e;
        }

        /* Markdown content styling */
        .prose-invert {
          color: #d1d5db;
        }
        .prose-invert a {
          text-decoration: underline;
        }
        .prose-invert blockquote {
          border-left: 3px solid #22c55e;
          padding-left: 1rem;
          color: #9ca3af;
        }
        .prose-invert code {
          background: #1f2937;
          padding: 0.2rem 0.4rem;
          border-radius: 0.25rem;
          font-size: 0.875rem;
        }
        .prose-invert pre {
          background: #1f2937;
          padding: 1rem;
          border-radius: 0.5rem;
          overflow-x: auto;
        }
        .prose-invert ul {
          list-style-type: disc;
          padding-left: 1.5rem;
        }
        .prose-invert ol {
          list-style-type: decimal;
          padding-left: 1.5rem;
        }
      `}</style>
    </div>
  );
};

export default Slide;
