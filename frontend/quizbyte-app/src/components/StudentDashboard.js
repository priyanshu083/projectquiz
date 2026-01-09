import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaUserGraduate } from 'react-icons/fa';
import AttemptedQuizzes from './AttemptedQuizzes';
import { UserCircle } from "lucide-react";

function StudentDashboard() {
  const [quizzes, setQuizzes] = useState([]);
  const [selectedTab, setSelectedTab] = useState('available');
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [score, setScore] = useState(null);
  const navigate = useNavigate();

  const studentName = localStorage.getItem('studentName') || 'Student';

  useEffect(() => {
    axios.get('http://localhost:5000/api/quizzes')
      .then((res) => {
        setQuizzes(res.data);
      })
      .catch((err) => {
        console.error('Error fetching quizzes:', err);
      });
  }, []);

  const handleQuizSelection = (quiz) => {
    setSelectedQuiz(quiz);
    navigate('/quiz', { state: { quiz } });
  };

  const handleLogout = () => {
    localStorage.removeItem('studentName');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#0f2a52] text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between bg-[#0d2144] px-6 py-4 shadow-lg">
        {/* Left - Student Icon */}
        <div className="flex items-center gap-3">
          <FaUserGraduate className="text-2xl text-white" />
        </div>

        {/* Center - Tabs */}
        <div className="flex gap-8 ml-56">
          <button
            onClick={() => setSelectedTab('available')}
            className={`px-3 py-1 rounded-md transition duration-200 ${
              selectedTab === 'available'
                ? 'bg-green-500 text-white font-semibold'
                : 'hover:text-green-400'
            }`}
          >
            Available Quizzes
          </button>
          <button
            onClick={() => setSelectedTab('attempted')}
            className={`px-3 py-1 rounded-md transition duration-200 ${
              selectedTab === 'attempted'
                ? 'bg-green-500 text-white font-semibold'
                : 'hover:text-green-400'
            }`}
          >
            Attempted Quizzes
          </button>
        </div>

        {/* Right - Welcome + Logout */}
        <div className="flex items-center gap-4">
          <span className="flex items-center space-x-2 px-4 py-2 rounded-xl shadow-md w-fit">
            <UserCircle className="w-8 h-8 text-blue-600" />
            <span className="font-semibold text-white">
            {studentName}
            </span>
          </span>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="p-6">
        {/* Available Quizzes */}
        {selectedTab === 'available' && (
          <div className="space-y-4">
            {quizzes.length > 0 ? (
              quizzes.map((quiz) => (
                <div key={quiz._id} className="bg-white text-black shadow-lg p-4 rounded-lg">
                  <h2 className="text-xl font-bold">{quiz.subject}</h2>
                  <p className="text-gray-700">{quiz.module}</p>
                  <p className="text-sm italic text-gray-500">Created by: {quiz.facultyName}</p>
                  <button
                    className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
                    onClick={() => handleQuizSelection(quiz)}
                  >
                    Start Quiz
                  </button>
                </div>
              ))
            ) : (
              <p className="text-white">Loading quizzes...</p>
            )}
          </div>
        )}

        {/* Attempted Quizzes */}
        {selectedTab === 'attempted' && (
          <div className="text-white text-lg">
            <AttemptedQuizzes studentName={studentName}/>
          </div>
        )}

        {/* Score display */}
        {score !== null && (
          <p className="mt-4 text-lg font-semibold">
            You scored {score} out of {selectedQuiz?.questions?.length}.
          </p>
        )}
      </div>
    </div>
  );
}

export default StudentDashboard;
