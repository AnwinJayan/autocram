import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  FaTrashAlt,
  FaEye,
  FaPlusCircle,
  FaPlay,
  FaBook,
  FaGraduationCap,
  FaLayerGroup,
} from "react-icons/fa";
import { useAlert } from "../context/AlertContext";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("courses");
  const [courses, setCourses] = useState([]);
  const [studySessions, setStudySessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showAlert } = useAlert();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get("http://localhost:5000/courses");
        setCourses(response.data);
      } catch (err) {
        showAlert("Failed to load courses", "error");
      }
    };

    const fetchStudySessions = async () => {
      try {
        const response = await axios.get("http://localhost:5000/ss");
        setStudySessions(response.data);
      } catch (err) {
        showAlert("Failed to load study sessions", "error");
      }
    };

    Promise.all([fetchCourses(), fetchStudySessions()]).finally(() =>
      setLoading(false)
    );
  }, [showAlert]);

  const handleDelete = async (id, type) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this?"
    );
    if (!confirmDelete) return;

    try {
      if (type === "course") {
        await axios.delete(`http://localhost:5000/courses/${id}`);
        setCourses(courses.filter((course) => course._id !== id));
        showAlert("Course deleted successfully", "success");
      } else {
        await axios.delete(`http://localhost:5000/ss/${id}`);
        setStudySessions(studySessions.filter((session) => session._id !== id));
        showAlert("Study session deleted successfully", "success");
      }
    } catch (err) {
      showAlert(`Failed to delete ${type}`, "error");
    }
  };

  return (
    <div className="w-full flex items-center justify-center min-h-screen bg-gray-900 p-6">
      <div className="bg-gray-800 shadow-xl rounded-xl p-8 w-full max-w-5xl border border-gray-700 transition-all duration-300 hover:shadow-green-500/10">
        <div className="flex items-center justify-center mb-8">
          <FaLayerGroup className="text-green-500 text-3xl mr-3" />
          <h1 className="text-3xl font-bold text-green-400">Autocram</h1>
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center space-x-4 mb-8">
          <button
            className={`px-6 py-3 rounded-lg transition-all duration-300 flex items-center ${
              activeTab === "courses"
                ? "bg-green-600 text-white shadow-lg"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
            onClick={() => setActiveTab("courses")}
          >
            <FaBook className="mr-2" />
            Courses
          </button>
          <button
            className={`px-6 py-3 rounded-lg transition-all duration-300 flex items-center ${
              activeTab === "sessions"
                ? "bg-green-600 text-white shadow-lg"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
            onClick={() => setActiveTab("sessions")}
          >
            <FaGraduationCap className="mr-2" />
            Study Sessions
          </button>
        </div>

        {loading && (
          <div className="flex justify-center items-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
          </div>
        )}

        {/* Courses Section */}
        {!loading && activeTab === "courses" && (
          <>
            {courses.length === 0 ? (
              <div className="text-center py-10 text-lg text-gray-400">
                No courses available. Create your first course!
              </div>
            ) : (
              <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <li
                    key={course._id}
                    className="p-5 border border-gray-700 rounded-lg bg-gray-700 shadow-md flex flex-col transition-all duration-300 hover:shadow-green-500/20 hover:border-gray-600 group"
                  >
                    <h2 className="text-xl font-semibold mb-2 text-green-400 group-hover:text-green-300 transition-colors duration-300">
                      {course.title}
                    </h2>
                    <p className="text-xs text-gray-400 mb-3">
                      Created on:{" "}
                      {new Date(course.createdAt).toLocaleDateString()}
                    </p>
                    <div className="mt-auto flex space-x-2">
                      <Link
                        to={`/view-course?courseId=${course._id}`}
                        className="flex items-center space-x-1 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-500 transition-all duration-300 flex-1 justify-center"
                      >
                        <FaEye className="mr-1" />
                        <span>View</span>
                      </Link>
                      <button
                        onClick={() => handleDelete(course._id, "course")}
                        className="flex items-center space-x-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-all duration-300"
                      >
                        <FaTrashAlt />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex justify-center mt-8">
              <Link
                to="/create-course"
                className="flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-green-700 transition-all duration-300 transform hover:-translate-y-1"
              >
                <FaPlusCircle size={20} />
                <span>Create New Course</span>
              </Link>
            </div>
          </>
        )}

        {/* Study Sessions Section */}
        {!loading && activeTab === "sessions" && (
          <>
            {studySessions.length === 0 ? (
              <div className="text-center py-10 text-lg text-gray-400">
                No study sessions available. Create your first session!
              </div>
            ) : (
              <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {studySessions.map((session) => (
                  <li
                    key={session._id}
                    className="p-5 border border-gray-700 rounded-lg bg-gray-700 shadow-md flex flex-col transition-all duration-300 hover:shadow-green-500/20 hover:border-gray-600 group"
                  >
                    <h2 className="text-xl font-semibold mb-2 text-green-400 group-hover:text-green-300 transition-colors duration-300">
                      {session.title}
                    </h2>

                    {/* Progress Bar */}
                    <div className="w-full bg-gray-800 rounded-full h-4 mb-3 shadow-inner overflow-hidden">
                      <div
                        className="bg-green-600 h-4 rounded-full transition-all duration-700 ease-in-out"
                        style={{ width: `${session.progress}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-300 mb-3">
                      Progress: {session.progress}%
                    </p>

                    <div className="flex justify-between text-xs text-gray-400 mb-4">
                      <p>
                        Created:{" "}
                        {new Date(session.createdAt).toLocaleDateString()}
                      </p>
                      <p>
                        Last Visited:{" "}
                        {new Date(session.updatedAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="mt-auto flex space-x-2">
                      <Link
                        to={`/play-ss?studySessionId=${session._id}`}
                        className="flex items-center space-x-1 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-500 transition-all duration-300 flex-1 justify-center"
                      >
                        <FaPlay className="mr-1" />
                        <span>Resume</span>
                      </Link>
                      <button
                        onClick={() => handleDelete(session._id, "session")}
                        className="flex items-center space-x-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-all duration-300"
                      >
                        <FaTrashAlt />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex justify-center mt-8">
              <Link
                to="/create-ss"
                className="flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-green-700 transition-all duration-300 transform hover:-translate-y-1"
              >
                <FaPlusCircle size={20} />
                <span>Create New Study Session</span>
              </Link>
            </div>
          </>
        )}
      </div>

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

export default Dashboard;
