import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAlert } from "../context/AlertContext";
import {
  FaArrowLeft,
  FaCloudUploadAlt,
  FaStop,
  FaCheckCircle,
  FaFileUpload,
  FaBook,
} from "react-icons/fa";

const CourseCreation = () => {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState(null);
  const [sections, setSections] = useState([]);
  const [ws, setWs] = useState(null);
  const [progress, setProgress] = useState(0);
  const [processingStopped, setProcessingStopped] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [courseTitle, setCourseTitle] = useState("");
  const { showAlert } = useAlert();

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://localhost:5000/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Upload failed");

      const data = await response.json();
      setFileName(data.filename);
    } catch (error) {
      console.error("Error uploading file:", error);
    }
  };

  useEffect(() => {
    if (!fileName) return;

    const socket = new WebSocket("ws://localhost:5000/ws/process_pdf");
    setWs(socket);

    socket.onopen = () => socket.send(fileName);

    socket.onmessage = (event) => {
      const receivedData = JSON.parse(event.data);
      setSections((prev) => [...prev, receivedData]);
      setProgress(receivedData.progress);
    };

    socket.onerror = (error) => console.error("WebSocket error:", error);
    socket.onclose = () => console.log("WebSocket disconnected");

    return () => socket.close();
  }, [fileName]);

  const stopProcessing = () => {
    if (ws) {
      ws.close();
      setWs(null);
      setProcessingStopped(true);
    }
  };

  const openModal = () => {
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setCourseTitle("");
  };

  const handleCourseCreation = async () => {
    if (!courseTitle) return;

    const courseData = {
      course: { title: courseTitle },
      sections,
    };

    try {
      const response = await fetch("http://localhost:5000/courses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(courseData),
      });

      if (response.ok) {
        showAlert("Course created successfully!", "success");
      } else {
        throw new Error("Failed to create course");
      }
    } catch (error) {
      showAlert("Error creating course!", "error");
    } finally {
      closeModal();
    }
  };

  return (
    <div className="w-full flex flex-col items-center min-h-screen bg-gray-900 text-gray-100 relative">
      {/* Back to Dashboard Link */}
      <Link
        to="/"
        className="absolute top-4 left-4 text-gray-900 bg-green-500 hover:bg-green-600 px-4 py-2 rounded-md transition-all duration-300 ease-in-out transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-green-400 flex items-center shadow-lg"
      >
        <FaArrowLeft className="mr-2" /> Back to Dashboard
      </Link>

      {!fileName && (
        <div className="w-full max-w-lg p-8 bg-gray-800 shadow-xl mt-16 rounded-xl border border-gray-700 transition-all duration-300 hover:shadow-green-500/20">
          <div className="flex items-center justify-center mb-6">
            <FaBook className="text-green-500 text-3xl mr-3" />
            <h2 className="text-2xl font-semibold text-center text-green-400">
              Upload Course File
            </h2>
          </div>

          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-600 rounded-lg cursor-pointer bg-gray-700 hover:bg-gray-700/70 hover:border-green-500 transition-all duration-300">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <FaFileUpload className="w-8 h-8 mb-3 text-green-500" />
              <p className="mb-2 text-sm text-gray-300">
                <span className="font-semibold">Click to upload</span> or drag
                and drop
              </p>
              <p className="text-xs text-gray-400">PDF files only</p>
            </div>
            <input type="file" className="hidden" onChange={handleFileChange} />
          </label>

          {file && (
            <div className="mt-4 p-3 bg-gray-700 rounded-lg text-sm flex items-center">
              <div className="mr-2 text-green-400">
                <FaFileUpload />
              </div>
              <span className="truncate">{file.name}</span>
            </div>
          )}

          <button
            onClick={handleUpload}
            className="w-full mt-6 bg-green-600 text-white px-5 py-3 rounded-lg shadow-lg hover:bg-green-700 transition-all duration-300 flex items-center justify-center group"
          >
            <FaCloudUploadAlt className="mr-2 group-hover:animate-bounce" />
            Start Processing
          </button>
        </div>
      )}

      {fileName && (
        <div className="w-full max-w-2xl p-8 bg-gray-800 shadow-xl rounded-xl border border-gray-700 mt-10 transition-all duration-300 hover:shadow-green-500/20">
          <h2 className="text-2xl font-semibold mb-6 text-green-400 flex items-center">
            <FaCloudUploadAlt className="mr-2" />
            Processing Progress
          </h2>

          <div className="w-full bg-gray-700 h-6 rounded-full overflow-hidden mb-6 shadow-inner">
            <div
              className="h-full bg-green-600 transition-all duration-500 flex items-center justify-end pr-2"
              style={{ width: `${progress}%` }}
            >
              {progress > 10 && (
                <span className="text-xs font-bold">{progress}%</span>
              )}
            </div>
          </div>

          <p className="text-center text-lg font-medium text-gray-300 mb-8">
            {progress === 100
              ? "Processing complete!"
              : `${progress}% completed`}
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-6 text-green-400 flex items-center">
            <FaBook className="mr-2" />
            Course Preview
          </h2>

          {/* Markdown Preview Container with Fixed Height & Scroll */}
          <div className="w-full max-h-64 overflow-y-auto border border-gray-700 p-4 bg-gray-900 shadow-inner rounded-lg custom-scrollbar">
            {sections.length === 0 ? (
              <p className="text-gray-500 italic text-center p-6">
                Sections will appear here as they are processed...
              </p>
            ) : (
              sections.map((section, index) => (
                <div
                  key={index}
                  className="mb-6 last:mb-0 border-b border-gray-700 pb-4 hover:bg-gray-800 p-3 rounded transition-all duration-200"
                >
                  <h2 className="text-xl font-semibold mb-2 text-green-400">
                    {section.heading}
                  </h2>
                  <p className="text-gray-300">{section.summary}</p>
                </div>
              ))
            )}
          </div>

          <div className="mt-8 flex flex-col gap-4">
            {progress < 100 && !processingStopped && (
              <button
                onClick={stopProcessing}
                className="w-full bg-red-600 text-white px-5 py-3 rounded-lg shadow-md hover:bg-red-700 transition-all duration-300 flex items-center justify-center"
              >
                <FaStop className="mr-2" /> Stop Processing
              </button>
            )}

            {(progress === 100 || processingStopped) && (
              <button
                onClick={openModal}
                className="w-full bg-green-600 text-white px-5 py-3 rounded-lg shadow-md hover:bg-green-700 transition-all duration-300 flex items-center justify-center"
              >
                <FaCheckCircle className="mr-2" /> Create Course
              </button>
            )}
          </div>
        </div>
      )}

      {/* Modal for Course Creation */}
      {modalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-80 z-50 backdrop-blur-sm transition-all duration-300">
          <div className="bg-gray-800 p-8 rounded-lg w-96 border border-gray-700 shadow-2xl animate-fadeIn">
            <h2 className="text-2xl font-semibold mb-4 text-green-400 flex items-center">
              <FaBook className="mr-2" />
              Enter Course Title
            </h2>
            <input
              type="text"
              value={courseTitle}
              onChange={(e) => setCourseTitle(e.target.value)}
              className="w-full p-3 border border-gray-600 rounded-lg mb-6 bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
              placeholder="Course Title"
            />
            <div className="flex gap-4">
              <button
                onClick={closeModal}
                className="w-full bg-gray-600 text-white px-5 py-3 rounded-lg hover:bg-gray-700 transition-all duration-300"
              >
                Cancel
              </button>
              <button
                onClick={handleCourseCreation}
                className="w-full bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700 transition-all duration-300"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add some global styles for animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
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
      `}</style>
    </div>
  );
};

export default CourseCreation;
