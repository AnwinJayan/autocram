import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  FaCheckSquare,
  FaRegSquare,
  FaArrowLeft,
  FaBook,
  FaGraduationCap,
  FaCheckCircle,
  FaList,
  FaChevronDown,
  FaChevronRight,
} from "react-icons/fa";
import { useAlert } from "../context/AlertContext";

const StudyApp = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [topics, setTopics] = useState([]);
  const [selectedTopics, setSelectedTopics] = useState(new Set());
  const [collapsedTopics, setCollapsedTopics] = useState(new Set());
  const [showModal, setShowModal] = useState(false);
  const [sessionTitle, setSessionTitle] = useState("");
  const { showAlert } = useAlert();

  useEffect(() => {
    axios.get("http://localhost:5000/courses").then((response) => {
      setCourses(response.data);
    });
  }, []);

  const handleCourseSelect = (course) => {
    setSelectedCourse(course);
    axios
      .get(`http://localhost:5000/courses/sections/list/${course._id}`)
      .then((response) => {
        setTopics(response.data);
        setSelectedTopics(new Set());
        setCollapsedTopics(new Set());
      });
  };

  const toggleSelection = (topic) => {
    const newSelected = new Set(selectedTopics);
    if (newSelected.has(topic._id)) {
      newSelected.delete(topic._id);
      let startIndex = topics.findIndex((t) => t._id === topic._id);
      let baseLevel = topic.level;
      for (let i = startIndex + 1; i < topics.length; i++) {
        if (topics[i].level > baseLevel) {
          newSelected.delete(topics[i]._id);
        } else break;
      }
    } else {
      newSelected.add(topic._id);
      let startIndex = topics.findIndex((t) => t._id === topic._id);
      let baseLevel = topic.level;
      for (let i = startIndex + 1; i < topics.length; i++) {
        if (topics[i].level > baseLevel) {
          newSelected.add(topics[i]._id);
        } else break;
      }
    }
    setSelectedTopics(newSelected);
  };

  const toggleCollapse = (topic) => {
    const newCollapsed = new Set(collapsedTopics);
    if (newCollapsed.has(topic._id)) {
      newCollapsed.delete(topic._id);
    } else {
      newCollapsed.add(topic._id);
    }
    setCollapsedTopics(newCollapsed);
  };

  const handleSubmit = () => {
    setShowModal(true);
  };

  const createStudySession = () => {
    const requestData = {
      title: sessionTitle,
      sections: Array.from(selectedTopics),
    };

    axios
      .post("http://localhost:5000/ss", requestData)
      .then(() => {
        showAlert("Study session created successfully!", "success");
        setShowModal(false);
        setSessionTitle("");
      })
      .catch((error) => {
        showAlert("Error creating session!", "error");
        console.error("Error creating session:", error);
      });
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

      <div className="w-full max-w-4xl p-8 bg-gray-800 shadow-xl mt-16 rounded-xl border border-gray-700 transition-all duration-300 hover:shadow-green-500/20">
        <div className="flex items-center justify-center mb-6">
          <FaGraduationCap className="text-green-500 text-3xl mr-3" />
          <h2 className="text-2xl font-semibold text-center text-green-400">
            Select a Course to Study
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {courses.map((course) => (
            <div
              key={course._id}
              className={`p-5 border border-gray-700 rounded-lg cursor-pointer shadow transition-all duration-300 flex items-center ${
                selectedCourse?._id === course._id
                  ? "bg-gray-700 border-green-500 shadow-green-500/20"
                  : "bg-gray-800 hover:bg-gray-700 hover:border-gray-600"
              }`}
              onClick={() => handleCourseSelect(course)}
            >
              <FaBook
                className={`mr-3 ${
                  selectedCourse?._id === course._id
                    ? "text-green-500"
                    : "text-gray-400"
                }`}
              />
              <span className="font-medium">{course.title}</span>
            </div>
          ))}
        </div>

        {selectedCourse && (
          <div className="mt-6 bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-md transition-all duration-300 animate-fadeIn">
            <h2 className="text-xl font-semibold mb-5 text-green-400 flex items-center">
              <FaList className="mr-2" /> Select Topics
            </h2>

            <div className="max-h-64 overflow-y-auto border border-gray-700 p-4 bg-gray-900 shadow-inner rounded-lg custom-scrollbar">
              <ul className="space-y-2">
                {topics.map((topic, index) => {
                  const isCollapsed = collapsedTopics.has(topic._id);
                  const isSubtopic =
                    index > 0 && topics[index - 1].level < topic.level;
                  const parentCollapsed =
                    isSubtopic && collapsedTopics.has(topics[index - 1]._id);

                  return !parentCollapsed ? (
                    <li
                      key={topic._id}
                      className="flex items-center gap-2 cursor-pointer p-2 hover:bg-gray-800 rounded transition-colors duration-200"
                      style={{ marginLeft: `${topic.level * 16}px` }}
                      onClick={() => toggleSelection(topic)}
                    >
                      <button
                        className="text-gray-400 focus:outline-none"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCollapse(topic);
                        }}
                      >
                        {topic.level === 0 &&
                          (isCollapsed ? (
                            <FaChevronRight />
                          ) : (
                            <FaChevronDown />
                          ))}
                      </button>

                      {selectedTopics.has(topic._id) ? (
                        <FaCheckSquare className="text-green-500 text-lg" />
                      ) : (
                        <FaRegSquare className="text-gray-400 text-lg" />
                      )}
                      <span
                        className={
                          selectedTopics.has(topic._id)
                            ? "text-green-400"
                            : "text-gray-300"
                        }
                      >
                        {topic.heading}
                      </span>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>

            <button
              onClick={handleSubmit}
              className="mt-6 w-full bg-green-600 text-white px-5 py-3 rounded-lg shadow-md hover:bg-green-700 transition-all duration-300 flex items-center justify-center group disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={selectedTopics.size === 0}
            >
              <FaCheckCircle className="mr-2 group-hover:animate-pulse" />
              Create Study Session
            </button>
          </div>
        )}
      </div>
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-80 z-50 backdrop-blur-sm transition-all duration-300">
          <div className="bg-gray-800 p-8 rounded-lg w-96 border border-gray-700 shadow-2xl animate-fadeIn">
            <h2 className="text-2xl font-semibold mb-4 text-green-400 flex items-center">
              <FaGraduationCap className="mr-2" />
              Enter Study Session Title
            </h2>
            <input
              type="text"
              value={sessionTitle}
              onChange={(e) => setSessionTitle(e.target.value)}
              className="w-full p-3 border border-gray-600 rounded-lg mb-6 bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
              placeholder="Study Session Title"
            />
            <div className="flex gap-4">
              <button
                onClick={() => setShowModal(false)}
                className="w-full bg-gray-600 text-white px-5 py-3 rounded-lg hover:bg-gray-700 transition-all duration-300"
              >
                Cancel
              </button>
              <button
                onClick={createStudySession}
                className="w-full bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700 transition-all duration-300"
                disabled={!sessionTitle.trim()}
              >
                Create Study Session
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudyApp;
