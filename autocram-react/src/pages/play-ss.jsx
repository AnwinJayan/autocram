import React, { useState, useEffect } from "react";
import {
  FiArrowLeft,
  FiArrowRight,
  FiHome,
  FiClock,
  FiRefreshCw,
  FiBookOpen,
  FiLoader,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import Slide from "../components/SsSlide";

const StudySessionPage = () => {
  const studySessionId = new URLSearchParams(window.location.search).get(
    "studySessionId"
  );
  const [studySession, setStudySession] = useState(null);
  const [sections, setSections] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0); // Elapsed time in seconds
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStudySessionData = async () => {
      setIsLoading(true);
      try {
        const sessionRes = await fetch(
          `http://localhost:5000/ss/sections/${studySessionId}`
        );
        const sessionData = await sessionRes.json();
        setStudySession(sessionData);
        setProgress(sessionData.progress);

        const fetchedSections = await Promise.all(
          sessionData.sections.map(async (sectionId) => {
            const sectionRes = await fetch(
              `http://localhost:5000/courses/sections/${sectionId}`
            );
            return await sectionRes.json();
          })
        );

        setSections(fetchedSections);
        const initialSlide = Math.min(
          Math.floor((sessionData.progress / 100) * fetchedSections.length),
          fetchedSections.length - 1
        );
        setCurrentSlide(initialSlide);
      } catch (error) {
        console.error("Error fetching study session data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (studySessionId) fetchStudySessionData();
  }, [studySessionId]);

  // Timer logic: Updates elapsed time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer); // Cleanup on unmount
  }, []);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(
      2,
      "0"
    )}`;
  };

  const updateProgress = async (newProgress) => {
    try {
      await fetch(
        `http://localhost:5000/ss/update-progress/${studySessionId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ progress: newProgress }),
        }
      );
      setProgress(newProgress);
    } catch (error) {
      console.error("Error updating progress:", error);
    }
  };

  const nextSlide = () => {
    if (currentSlide < sections.length - 1) {
      const newSlide = currentSlide + 1;
      setCurrentSlide(newSlide);
      const newProgress = Math.round(((newSlide + 1) / sections.length) * 100);
      if (newProgress > progress) {
        updateProgress(newProgress);
      }
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) setCurrentSlide(currentSlide - 1);
  };

  const handleDropdownChange = (event) => {
    setCurrentSlide(Number(event.target.value));
  };

  const resetProgress = async () => {
    await updateProgress(0);
    setCurrentSlide(0);
    setElapsedTime(0); // Reset timer
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      prevSlide();
    } else if (event.key === "ArrowRight") {
      nextSlide();
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentSlide, sections]);

  return (
    <div
      className="h-screen w-full flex flex-col items-center justify-center p-4 overflow-hidden bg-gradient-to-b from-gray-900 to-gray-800 text-gray-100"
      tabIndex="0"
    >
      {/* Progress bar at top */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-700">
        <div
          className="h-full bg-green-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Home navigation link */}
      <Link
        to="/"
        className="absolute top-4 left-4 bg-green-600 text-white p-3 rounded-md hover:bg-green-700 transition-all duration-300 shadow-lg flex items-center space-x-2 transform hover:-translate-y-1"
      >
        <FiHome size={20} />
        <span>Home</span>
      </Link>

      {/* Timer display */}
      <div className="absolute top-4 right-4 bg-gray-800 text-green-400 p-2 rounded-md shadow-lg flex items-center space-x-2">
        <FiClock size={18} />
        <span className="font-mono">{formatTime(elapsedTime)}</span>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center h-64 animate-pulse">
          <FiLoader className="animate-spin text-green-500" size={40} />
          <p className="mt-4 text-gray-400">Loading study session content...</p>
        </div>
      ) : (
        <>
          {studySession && (
            <div className="flex flex-col items-center mb-6">
              <div className="flex items-center text-green-400 mb-2">
                <FiBookOpen className="mr-3" size={28} />
                <h1 className="text-3xl font-bold text-center">
                  {studySession.title}
                </h1>
              </div>
            </div>
          )}

          {/* Progress indicator */}
          <div className="w-full max-w-lg mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-400">Progress</span>
              <span className="text-sm font-medium text-green-400">
                {progress}%
              </span>
            </div>
            <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-500 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Reset button */}
          <button
            onClick={resetProgress}
            className="mb-6 px-4 py-2 bg-gray-800 text-gray-300 rounded-md border border-gray-700 hover:bg-gray-700 transition-all duration-300 flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-50"
          >
            <FiRefreshCw size={16} className="text-green-500" />
            <span>Reset Progress</span>
          </button>

          <div className="flex items-stretch justify-center w-full space-x-4 px-4">
            <button
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="bg-green-600 text-white p-3 rounded-md disabled:bg-gray-700 disabled:text-gray-500 transition-all duration-300 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-50 flex items-center justify-center"
            >
              <FiArrowLeft size={24} />
            </button>

            {sections.length > 0 && <Slide section={sections[currentSlide]} />}

            <button
              onClick={nextSlide}
              disabled={currentSlide === sections.length - 1}
              className="bg-green-600 text-white p-3 rounded-md disabled:bg-gray-700 disabled:text-gray-500 transition-all duration-300 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-50 flex items-center justify-center"
            >
              <FiArrowRight size={24} />
            </button>
          </div>

          <div className="flex justify-center mt-6">
            <div className="relative">
              <select
                onChange={handleDropdownChange}
                value={currentSlide}
                className="appearance-none bg-gray-800 border border-gray-600 text-gray-100 px-4 py-2 pr-8 rounded-md hover:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
              >
                {sections.map((section, index) => (
                  <option
                    key={section._id}
                    value={index}
                    className="bg-gray-800"
                  >
                    {section.heading}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                <svg
                  className="fill-current h-4 w-4"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="mt-4 text-gray-500 text-sm">
            Slide {currentSlide + 1} of {sections.length}
          </div>
        </>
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
      `}</style>
    </div>
  );
};

export default StudySessionPage;
