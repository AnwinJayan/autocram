import React, { useState, useRef } from "react";
import {
  FaMicrophone,
  FaMicrophoneAlt,
  FaTimesCircle,
  FaPaperPlane,
} from "react-icons/fa";

const Evaluate = ({ content, setShowModal }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [file, setFile] = useState(null); // Holds the audio file for upload
  const [fileName, setFileName] = useState(""); // Stores the uploaded file's name
  const [responseData, setResponseData] = useState(null); // Holds the response from eval API
  const [recordingDuration, setRecordingDuration] = useState(0);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const timerRef = useRef(null);

  // Start recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (e) => {
        audioChunksRef.current.push(e.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, {
          type: "audio/wav",
        });
        setAudioBlob(audioBlob);
        setFile(audioBlob); // Store the blob as a file for uploading

        // Stop all tracks of the stream
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setRecordingDuration(0);

      // Start timer for recording duration
      timerRef.current = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);
    } catch (error) {
      console.error("Error accessing microphone:", error);
      alert("Could not access microphone. Please check permissions.");
    }
  };

  // Stop recording
  const stopRecording = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
      clearInterval(timerRef.current);
      setIsRecording(false);
    }
  };

  // Format seconds to MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  // Handle file upload
  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file, "recorded_audio.wav");

    try {
      // Upload the file
      const uploadResponse = await fetch("http://localhost:5000/upload", {
        method: "POST",
        body: formData,
      });

      if (!uploadResponse.ok) throw new Error("Upload failed");

      const data = await uploadResponse.json();
      const { filename } = data;
      setFileName(filename); // Store the filename received from the upload response

      // After file upload, send the file_name and content to the /eval/process route
      const evalResponse = await fetch("http://localhost:5000/eval/process", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          file_name: filename,
          content: content, // Pass the content from props
        }),
      });

      if (!evalResponse.ok) throw new Error("Processing failed");

      const evalData = await evalResponse.json();
      setResponseData(evalData); // Store the response data
    } catch (error) {
      console.error("Error uploading or processing file:", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-90 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-gray-800 p-8 rounded-lg w-full max-w-md relative border border-gray-700 shadow-xl text-gray-100 animate-fadeIn">
        <button
          className="absolute top-3 right-3 text-gray-400 hover:text-green-400 transition-colors duration-200"
          onClick={() => setShowModal(false)} // Close the modal
          aria-label="Close"
        >
          <FaTimesCircle size={20} />
        </button>

        {responseData ? (
          <div className="animate-fadeIn">
            <h2 className="text-2xl font-bold mb-4 text-green-400">
              Evaluation Result
            </h2>

            <div className="mb-6 bg-gray-700 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Accuracy</span>
                <span
                  className={`text-xl font-bold ${
                    responseData.accuracy > 80
                      ? "text-green-400"
                      : responseData.accuracy > 50
                      ? "text-yellow-400"
                      : "text-red-400"
                  }`}
                >
                  {responseData.accuracy}%
                </span>
              </div>

              <div className="w-full bg-gray-600 rounded-full h-2.5">
                <div
                  className={`h-2.5 rounded-full ${
                    responseData.accuracy > 80
                      ? "bg-green-400"
                      : responseData.accuracy > 50
                      ? "bg-yellow-400"
                      : "bg-red-400"
                  }`}
                  style={{ width: `${responseData.accuracy}%` }}
                ></div>
              </div>
            </div>

            <h3 className="font-semibold mb-2 text-green-400">
              Topics You Missed:
            </h3>
            {responseData.missed.length > 0 ? (
              <ul className="list-disc pl-5 space-y-1 bg-gray-700 p-4 rounded-lg">
                {responseData.missed.map((item, index) => (
                  <li key={index} className="text-gray-200">
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-green-400 font-medium">
                Great job! You didn't miss any key points.
              </p>
            )}
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-bold mb-2 text-green-400">
              Say what you recall
            </h2>
            <p className="mb-6 text-gray-400 text-sm">
              Record yourself explaining the content in your own words.
            </p>

            <div className="flex flex-col items-center justify-center space-y-4">
              {/* Recording button */}
              <div
                className={`w-24 h-24 rounded-full flex items-center justify-center ${
                  isRecording
                    ? "bg-red-500 animate-pulse"
                    : "bg-green-600 hover:bg-green-500"
                } transition-colors duration-300 cursor-pointer shadow-lg`}
                onClick={isRecording ? stopRecording : startRecording}
              >
                {isRecording ? (
                  <div className="flex flex-col items-center">
                    <FaMicrophoneAlt className="text-white text-3xl mb-1" />
                    <span className="text-xs font-mono">
                      {formatTime(recordingDuration)}
                    </span>
                  </div>
                ) : (
                  <FaMicrophone className="text-white text-3xl" />
                )}
              </div>

              <span className="text-gray-300">
                {isRecording
                  ? "Tap to stop"
                  : file
                  ? "Recording saved"
                  : "Tap to record"}
              </span>

              {/* Audio visualization (simplified) */}
              {isRecording && (
                <div className="flex items-center justify-center h-8 space-x-1 mt-2">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-1 bg-green-400 rounded-full animate-sound-wave"
                      style={{
                        height: `${Math.random() * 24 + 8}px`,
                        animationDelay: `${i * 0.1}s`,
                      }}
                    ></div>
                  ))}
                </div>
              )}

              {/* Submit button */}
              {file && !isRecording && (
                <button
                  className="bg-green-600 text-white px-4 py-2 rounded-md flex items-center space-x-2 hover:bg-green-500 transition-colors duration-200 mt-2 shadow-md"
                  onClick={handleUpload}
                >
                  <FaPaperPlane />
                  <span>Submit Recording</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Custom animations */}
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }

        @keyframes sound-wave {
          0%,
          100% {
            height: 8px;
          }
          50% {
            height: 32px;
          }
        }

        .animate-sound-wave {
          animation: sound-wave 1s ease-in-out infinite;
        }

        @keyframes pulse {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.6;
          }
        }
      `}</style>
    </div>
  );
};

export default Evaluate;
