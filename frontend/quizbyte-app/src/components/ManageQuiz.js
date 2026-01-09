import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const ManageQuiz = ({ quizzes, fetchQuizzes }) => {
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctOptionIndex, setCorrectOptionIndex] = useState(null);

  // Show the edit modal for a selected quiz
  const handleEditQuiz = (quiz) => {
    setSelectedQuiz(quiz);
    setCurrentQuestion("");
    setOptions(["", "", "", ""]);
    setCorrectOptionIndex(null);
  };

  const handleSaveQuizChanges = async () => {
    if (!selectedQuiz) return;
    
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please log in again.");
      return;
    }
    
    try {
      await axios.put(
        `http://localhost:5000/api/faculty/update-quiz/${selectedQuiz._id}`,
        selectedQuiz,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Quiz updated successfully.");
      setSelectedQuiz(null);
      fetchQuizzes();
    } catch (error) {
      console.error("Failed to update quiz:", error);
      toast.error("Failed to update quiz. Please try again.");
    }
  };

  const handleDeleteQuiz = async (quizId) => {
    try {
      await axios.delete(`http://localhost:5000/api/faculty/delete-quiz/${quizId}`);
      fetchQuizzes();
    } catch (error) {
      toast.error("Failed to delete quiz. Please try again.");
    }
  };

  const handleDeleteQuestion = (questionIndex) => {
    setSelectedQuiz((prevQuiz) => ({
      ...prevQuiz,
      questions: prevQuiz.questions.filter((_, idx) => idx !== questionIndex),
    }));
  };

  const handleAddNewQuestion = () => {
    if (!currentQuestion.trim() || options.some((opt) => !opt.trim()) || correctOptionIndex === null) {
      toast.warn("All fields must be filled, and a correct option must be selected.");
      return;
    }

    const newQuestion = {
      questionText: currentQuestion,
      options: options.map((opt, idx) => ({
        optionText: opt,
        isCorrect: idx === correctOptionIndex,
      })),
    };

    setSelectedQuiz((prevQuiz) => ({
      ...prevQuiz,
      questions: [...prevQuiz.questions, newQuestion],
    }));
    
    // Clear fields
    setCurrentQuestion("");
    setOptions(["", "", "", ""]);
    setCorrectOptionIndex(null);
  };

  return (
    <div className="space-y-4">
      {quizzes.length === 0 ? (
        <p>No quizzes available.</p>
      ) : (
        quizzes.map((quiz) => (
          <div key={quiz._id} className="border p-4 rounded-md bg-gray-50">
            <h3 className="text-lg font-medium">{quiz.subject} - {quiz.module}</h3>
            <button onClick={() => handleEditQuiz(quiz)} className="bg-blue-500 text-white px-4 py-2 mt-2 rounded-xl font-semibold hover:bg-blue-600">Edit</button>
            {/* Delete Button */}
            <button onClick={() => handleDeleteQuiz(quiz._id)} className="bg-red-500 text-white px-4 py-2 mt-2 rounded-xl font-semibold ml-2 hover:bg-red-600">Delete</button>
          </div>
        ))
      )}

      {selectedQuiz && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-md max-w-xl w-full">
            <h2 className="text-lg font-bold mb-4">Editing Quiz: {selectedQuiz.subject} - {selectedQuiz.module}</h2>
            
            <ul className="mb-4 space-y-2">
              {selectedQuiz.questions.map((question, index) => (
                <li key={index} className="border-b pb-2 mb-2">
                  <span className="font-semibold">{index + 1}. {question.questionText}</span>
                  <button onClick={() => handleDeleteQuestion(index)} className="text-red-500 ml-4">Delete</button>
                </li>
              ))}
            </ul>

            <div>
              <h3 className="font-medium">Add New Question</h3>
              <input
                type="text"
                value={currentQuestion}
                onChange={(e) => setCurrentQuestion(e.target.value)}
                className="mt-2 p-2 border rounded w-full"
                placeholder="Enter question text"
              />
              <div className="mt-4">
                {options.map((option, idx) => (
                  <div key={idx} className="flex items-center mb-2">
                    <input
                      type="text"
                      value={option}
                      onChange={(e) => {
                        const newOptions = [...options];
                        newOptions[idx] = e.target.value;
                        setOptions(newOptions);
                      }}
                      className="p-2 border rounded w-full mr-2"
                      placeholder={`Option ${idx + 1}`}
                    />
                    <input
                      type="radio"
                      name="correctOption"
                      checked={correctOptionIndex === idx}
                      onChange={() => setCorrectOptionIndex(idx)}
                      className="ml-2"
                    />
                  </div>
                ))}
              </div>
              <button onClick={handleAddNewQuestion} className="bg-green-500 text-white px-4 py-2 mt-2 rounded hover:bg-green-600">Add Question</button>
            </div>

            <button onClick={handleSaveQuizChanges} className="bg-blue-500 text-white px-4 py-2 mt-4 rounded hover:bg-blue-600">
              Save Changes
            </button>
            <button onClick={() => setSelectedQuiz(null)} className="ml-4 text-red-500">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageQuiz;
