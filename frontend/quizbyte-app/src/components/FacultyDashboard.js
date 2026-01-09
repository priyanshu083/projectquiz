import { useState, useEffect } from "react";
import axios from "axios";
import ManageQuiz from "./ManageQuiz";
import { useNavigate } from "react-router-dom";
import { UserCheck, UserCircle } from "lucide-react";

const FacultyDashboard = () => {
  const [view, setView] = useState("createQuiz");
  const [quizzes, setQuizzes] = useState([]);
  const [subject, setSubject] = useState("");
  const [module, setModule] = useState("");
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctOptionIndex, setCorrectOptionIndex] = useState(null);
  const [facultyName, setFacultyName] = useState("Unknown Faculty");
  const [message, setMessage] = useState("");
  const [studentScores, setStudentScores] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const storedFacultyName = localStorage.getItem("facultyName"); 
    const token = localStorage.getItem("token");

    if (storedFacultyName && token) {
      setFacultyName(storedFacultyName)
      axios
        .get(`http://localhost:5000/api/faculty/quizzes?facultyName=${storedFacultyName}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => setQuizzes(res.data))
        .catch((err) => console.error("Error fetching quizzes:", err));
    } else {
      setMessage("No token found. Please log in again.");
    }
  }, []);

  const handleAddQuestion = () => {
    if (!currentQuestion.trim() || options.some((opt) => !opt.trim()) || correctOptionIndex === null) {
      setMessage("All fields must be filled, and a correct option must be selected.");
      return;
    }
    const newQuestion = {
      questionText: currentQuestion,
      options: options.map((opt, idx) => ({ optionText: opt, isCorrect: idx === correctOptionIndex })),
    };
    setQuestions([...questions, newQuestion]);
    setCurrentQuestion("");
    setOptions(["", "", "", ""]);
    setCorrectOptionIndex(null);
    setMessage("");
  };

  const handleCreateQuiz = async () => {
    if (!subject.trim() || !module.trim() || questions.length === 0) {
      setMessage("Please fill all fields and add at least one question.");
      return;
    }
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:5000/api/faculty/create-quiz", { subject, module, questions, facultyName }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("Quiz created successfully!");
      setSubject("");
      setModule("");
      setQuestions([]);
    } catch (error) {
      setMessage("Failed to create quiz. Please try again.");
    }
  };

  const handleDeleteQuiz = async (quizId) => {
    try {
      await axios.delete(`http://localhost:5000/api/faculty/delete-quiz/${quizId}`);
      setQuizzes(quizzes.filter((quiz) => quiz._id !== quizId));
      setMessage("Quiz deleted successfully.");
    } catch (error) {
      setMessage("Failed to delete quiz. Please try again.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("facultyName");
    navigate('/');
  };

  const fetchStudentScores = async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem("token");
      const facultyName = localStorage.getItem("facultyName")?.trim();
      if (!facultyName) {
        setMessage("Faculty name not found. Please log in again.");
        return;
      }

      const response = await axios.get(`http://localhost:5000/api/faculty/scores?facultyName=${facultyName}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStudentScores(response.data.scores);
      setView('studentScores');
    } catch (error) {
      console.error("Error fetching student scores:", error);
      setMessage("Failed to fetch student scores.");
    } finally {
      setIsLoading(false); 
    }
  };

  useEffect(() => {
    if (view === "studentScores") {
      fetchStudentScores();
    }
  }, [view]);


  return (
    <div className="min-h-screen bg-[#0f2a52] text-white">
      {/* Navbar */}
      <div className="flex items-center justify-between bg-[#0e1f3f] px-6 py-4 shadow">
        {/* Left: Icon */}
        <div className="flex items-center gap-2 text-white font-semibold">
          <UserCheck className="w-6 h-6" />
        </div>

        {/* Center: Navigation */}
        <div className="flex gap-4 ml-48">
          <button
            onClick={() => setView("createQuiz")}
            className={`px-3 py-1 rounded-xl ${view === "createQuiz" ? "text-white bg-blue-600" : "text-white hover:text-blue-400"}`}
          >
            Create Quiz
          </button>
          <button
            onClick={() => setView("manageQuiz")}
            className={`px-3 py-1 rounded-xl ${view === "manageQuiz" ? "text-white bg-blue-600" : "text-white hover:text-blue-400"}`}
          >
            Manage Quiz
          </button>
          <button
            onClick={() => setView("studentScores")}
            className={`px-3 py-1 rounded-xl ${view === "studentScores" ? "text-white bg-blue-600" : "text-white hover:text-blue-400"}`}
          >
            Student Scores
          </button>
        </div>

        {/* Right: Name + Logout */}
        <div className="flex items-center gap-4">
          <span className="flex items-center space-x-2 px-4 py-2 rounded-xl shadow-md w-fit">
          <UserCircle className="w-8 h-8 text-blue-600" />
          <span className="font-semibold text-white">
           {facultyName}
          </span>
          </span>
          <button onClick={handleLogout} className="bg-red-500 px-4 py-2 rounded-xl text-white flex items-center gap-1 font-semibold hover:bg-red-600">
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto p-6 bg-white text-black mt-6 rounded-md shadow">
        {view === "createQuiz" && (
          <>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Enter Subject"
              className="mb-4 p-2 w-full border rounded"
            />
            <input
              type="text"
              value={module}
              onChange={(e) => setModule(e.target.value)}
              placeholder="Enter Module"
              className="mb-4 p-2 w-full border rounded"
            />
            <div className="mb-4">
              <input
                type="text"
                value={currentQuestion}
                onChange={(e) => setCurrentQuestion(e.target.value)}
                placeholder="Enter Question"
                className="w-full p-2 border rounded mb-2"
              />
              {options.map((opt, idx) => (
                <div key={idx} className="flex items-center mb-2">
                  <input
                    type="radio"
                    name="correctOption"
                    value={idx}
                    checked={correctOptionIndex === idx}
                    onChange={() => setCorrectOptionIndex(idx)}
                    className="mr-2"
                  />
                  <input
                    type="text"
                    value={opt}
                    onChange={(e) => {
                      const updatedOptions = [...options];
                      updatedOptions[idx] = e.target.value;
                      setOptions(updatedOptions);
                    }}
                    placeholder={`Option ${idx + 1}`}
                    className="w-full p-2 border rounded"
                  />
                </div>
              ))}
              <button onClick={handleAddQuestion} className="bg-green-600 text-white px-4 py-2 mt-1 rounded-xl">
                Add Question
              </button>
            </div>

            {questions.length > 0 && (
              <div className="mb-4">
                <h3 className="text-lg font-semibold mb-2">Added Questions</h3>
                {questions.map((question, idx) => (
                  <div key={idx} className="border p-2 rounded mb-2">
                    <p className="font-semibold">{idx + 1}. {question.questionText}</p>
                    <ul className="ml-4 list-disc">
                      {question.options.map((opt, optIdx) => (
                        <li key={optIdx} className={opt.isCorrect ? "text-green-600 font-semibold" : ""}>
                          {opt.optionText} {opt.isCorrect ? "(Correct)" : ""}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            <button onClick={handleCreateQuiz} className=" bg-blue-600 text-white px-4 py-2 mt-2 rounded-xl">
              Create Quiz
            </button>
          </>
        )}

        {view === "manageQuiz" && (
          <ManageQuiz
            quizzes={quizzes}
            fetchQuizzes={() => {
              const token = localStorage.getItem("token");
              const name = localStorage.getItem('facultyName')
              axios
                .get(`http://localhost:5000/api/faculty/quizzes?facultyName=${name}`, {
                  headers: { Authorization: `Bearer ${token}` },
                })
                .then((res) => setQuizzes(res.data))
                .catch((err) => console.error("Error fetching quizzes:", err));
            }}
            handleDeleteQuiz={handleDeleteQuiz}
          />
        )}

        {view === "studentScores" && (
  <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl shadow-xl p-8 border border-green-200">
    <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">Scores</h2>

    {isLoading ? (
      <p className="text-center text-lg text-gray-500 animate-pulse">Loading...</p>
    ) : studentScores.length > 0 ? (
      <ul className="space-y-6">
        {studentScores.map((score, idx) => (
          <li
            key={idx}
            className="bg-white hover:bg-green-50 transition duration-200 border border-gray-200 rounded-xl p-5 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center"
          >
            <div className="space-y-1">
              <h3 className="text-xl font-semibold text-green-800">{score.studentName}</h3>
              <p className="text-sm text-gray-600 italic font-semibold">
                {score.course} - Semester {score.semester}
              </p>
              <p className="text-sm text-gray-800">Subject : {score.quizId?.subject || "Untitled Quiz"}</p>
              <p className="text-sm text-gray-800">Module: {score.quizId?.module || "Untitled Quiz"}</p>
            </div>

            <div className="mt-4 sm:mt-0 text-right">
              <p className="text-2xl font-bold text-green-600">
                {score.score} / {score.totalQuestions}
              </p>
              <p className="text-xs text-gray-500">{new Date(score.date).toLocaleDateString()}</p>
            </div>
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-center text-lg text-gray-500">No scores found.</p>
    )}
  </div>
)}

        {message && <p className="text-red-500 mt-4">{message}</p>}
      </div>
    </div>
  );
};

export default FacultyDashboard;
