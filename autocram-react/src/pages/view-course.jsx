import React, { useState, useEffect } from "react";
import {
  FiArrowLeft,
  FiArrowRight,
  FiHome,
  FiBook,
  FiLoader,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import Slide from "../components/Slide";

const CoursePage = () => {
  const courseId = new URLSearchParams(window.location.search).get("courseId");
  const [course, setCourse] = useState(null);
  const [sections, setSections] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCourseData = async () => {
      setIsLoading(true);
      try {
        const courseRes = await fetch(
          `http://localhost:5000/courses/${courseId}`
        );
        const courseData = await courseRes.json();

        const sectionsRes = await fetch(
          `http://localhost:5000/courses/sectionsByCourse/${courseId}`
        );
        const sectionsData = await sectionsRes.json();
        setSections(sectionsData);
      } catch (error) {
        console.error("Error fetching course data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCourseData();
  }, [courseId]);

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const nextSlide = () => {
    if (currentSlide < sections.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const handleDropdownChange = (event) => {
    setCurrentSlide(Number(event.target.value));
  };

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center p-4 overflow-hidden bg-gray-900 text-gray-100">
      {/* Home navigation link */}
      <Link
        to="/"
        className="absolute top-4 left-4 bg-green-600 text-white p-3 rounded-md hover:bg-green-700 transition-all duration-300 shadow-lg flex items-center space-x-2 transform hover:-translate-y-1"
      >
        <FiHome size={20} />
        <span>Home</span>
      </Link>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center h-64">
          <FiLoader className="animate-spin text-green-500" size={40} />
          <p className="mt-4 text-gray-400">Loading course content...</p>
        </div>
      ) : (
        <>
          {course && (
            <div className="flex items-center mb-6 text-green-400">
              <FiBook className="mr-3" size={28} />
              <h1 className="text-3xl font-semibold text-center">
                {course.title}
              </h1>
            </div>
          )}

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

      {/* Add some global styles for scrollbar */}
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

export default CoursePage;
