import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  FiFileText,
  FiBookOpen,
  FiList,
  FiHelpCircle,
  FiCheckCircle,
} from "react-icons/fi";
import Evaluate from "./Evaluate"; // Import the Evaluate component

const Slide = ({ section }) => {
  const [activeSection, setActiveSection] = useState("original");
  const [showModal, setShowModal] = useState(false); // State to control modal visibility

  // Define an array of objects to hold the tab information
  const sectionTabs = [
    { name: "original", label: "Original", icon: <FiFileText size={18} /> },
    { name: "summary", label: "Summary", icon: <FiBookOpen size={18} /> },
    { name: "keypoints", label: "Key Points", icon: <FiList size={18} /> },
    { name: "questions", label: "Questions", icon: <FiHelpCircle size={18} /> },
  ];

  // Function to get the content of the active section
  const getContent = () => {
    switch (activeSection) {
      case "original":
        return section.original || "No content available.";
      case "summary":
        return section.summary || "No summary available.";
      case "keypoints":
        return section.keypoints?.join("\n\n- ") || "No key points available.";
      case "questions":
        return section.questions?.join("\n\n- ") || "No questions available.";
      default:
        return "";
    }
  };

  // Render the component
  return (
    <div className="w-full h-[70vh] flex items-center justify-center">
      <div className="w-3/4 h-full bg-gray-800 border border-gray-700 rounded-lg shadow-lg flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl">
        {/* Fixed Header Section */}
        <div className="p-6 border-b border-gray-700 bg-gray-850 relative">
          {/* Test Button */}
          <button
            className="absolute top-4 right-4 bg-green-600 text-white px-4 py-2 rounded-md shadow-md hover:bg-green-500 transition-all duration-200 flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-50 transform hover:-translate-y-1"
            onClick={() => setShowModal(true)} // Show the modal when clicked
          >
            <FiCheckCircle size={16} />
            <span>Test</span>
          </button>

          <h2 className="text-2xl font-semibold mb-4 text-green-400">
            {section.heading}
          </h2>

          {/* Section Tabs Navigation Buttons */}
          <div className="flex flex-wrap space-x-2 space-y-0">
            {sectionTabs.map(({ name, label, icon }) => (
              <button
                key={name}
                onClick={() => setActiveSection(name)}
                className={`px-4 py-2 flex items-center space-x-2 rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-50 ${
                  activeSection === name
                    ? "bg-green-600 text-white shadow-md"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                <span
                  className={
                    activeSection === name ? "text-white" : "text-gray-400"
                  }
                >
                  {icon}
                </span>
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Markdown Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-800 text-gray-100">
          <div className="animate-fadeIn prose prose-invert prose-green max-w-none">
            <ReactMarkdown>{getContent()}</ReactMarkdown>
          </div>
        </div>

        {/* Modal to show Evaluate component */}
        {showModal && (
          <Evaluate
            content={section.original} // Pass the original content to Evaluate
            setShowModal={setShowModal} // Function to close the modal
          />
        )}

        {/* Custom scrollbar and fadeIn animation */}
        <style jsx global>{`
          /* Custom scrollbar */
          .overflow-y-auto::-webkit-scrollbar {
            width: 8px;
          }

          .overflow-y-auto::-webkit-scrollbar-track {
            background: rgba(31, 41, 55, 0.5);
            border-radius: 10px;
          }

          .overflow-y-auto::-webkit-scrollbar-thumb {
            background: rgba(16, 185, 129, 0.5);
            border-radius: 10px;
          }

          .overflow-y-auto::-webkit-scrollbar-thumb:hover {
            background: rgba(16, 185, 129, 0.7);
          }

          /* Fade in animation for content */
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .animate-fadeIn {
            animation: fadeIn 0.3s ease-out forwards;
          }

          /* Markdown content styling */
          .prose-invert a {
            color: #10b981;
            text-decoration: none;
          }

          .prose-invert a:hover {
            text-decoration: underline;
          }

          .prose-invert blockquote {
            border-left: 3px solid #10b981;
            padding-left: 1rem;
            color: #9ca3af;
          }

          .prose-invert code {
            background: rgba(16, 185, 129, 0.1);
            padding: 0.2rem 0.4rem;
            border-radius: 4px;
            font-family: monospace;
          }
        `}</style>
      </div>
    </div>
  );
};

export default Slide;
