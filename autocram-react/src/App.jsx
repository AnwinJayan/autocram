import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/dashboard";
import CreateCourse from "./pages/create-course";
import ViewCourse from "./pages/view-course";
import CreateSs from "./pages/create-ss";
import StudySessionPage from "./pages/play-ss";
// import Evaluate from "./components/evaluate";
import { AlertProvider } from "./context/AlertContext";
import Alert from "./components/Alert";

function App() {
  return (
    <AlertProvider>
      <Router>
        <div className="min-h-screen bg-gray-100 flex flex-col items-center">
          <Alert />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create-course" element={<CreateCourse />} />
            <Route path="/view-course" element={<ViewCourse />} />
            <Route path="/create-ss" element={<CreateSs />} />
            <Route path="/play-ss" element={<StudySessionPage />} />
            {/* <Route path="/test-eval" element={<Evaluate />} /> */}
          </Routes>
        </div>
      </Router>
    </AlertProvider>
  );
}

export default App;
