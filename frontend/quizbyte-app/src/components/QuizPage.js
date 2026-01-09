import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

function QuizPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const quiz = location.state?.quiz;
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const studentName = localStorage.getItem('studentName');
  const course = localStorage.getItem('studentCourse');
  const semester = localStorage.getItem('studentSemester');


  if (!quiz) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <p className="text-red-500 text-lg">Error: Quiz data not found.</p>
          <button
            className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600"
            onClick={() => navigate('/student-dashboard')}
          >
            Go Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const handleAnswerChange = (questionId, optionText) => {
    setAnswers((prevAnswers) => ({
      ...prevAnswers,
      [questionId]: optionText,
    }));
  };

  const handleSubmit = async () => {
    const correctAnswers = quiz.questions.reduce((acc, question) => {
      const selectedAnswer = answers[question._id];
      const correctOption = question.options.find((option) => option.isCorrect);
      return acc + (selectedAnswer === correctOption.optionText ? 1 : 0);
    }, 0);

    setScore(correctAnswers);

    try {
      await axios.post('http://localhost:5000/api/student/submit-score', {
        studentName: studentName, 
        course: course,            
        semester: semester,        
        quizId: quiz._id,
        score: correctAnswers,
      });
      console.log('Quiz submitted successfully');
    } catch (error) {
      console.error('Error submitting quiz:', error);
    }
  };
    

  return (
    <div className="min-h-screen bg-[#0f2a52] p-6">
      <button
  onClick={() => navigate('/student-dashboard')}
  className="absolute top-6 left-6 bg-gradient-to-r from-blue-600 to-blue-800 text-white px-4 py-2 rounded-full shadow-md hover:from-blue-700 hover:to-blue-900 transition-all duration-300 flex items-center gap-2"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth="1.5"
    stroke="currentColor"
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.75 19.5L8.25 12l7.5-7.5"
    />
  </svg>
  Back
</button>

      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-semibold text-center text-blue-600 mb-6">
          {quiz.subject} - {quiz.module}
        </h1>
        <p className="text-center text-gray-600 italic mb-8">Created by: {quiz.facultyName}</p>

        {score === null ? (
          <>
            {quiz.questions.map((question, index) => (
              <div key={question._id} className="mb-8 border-b pb-4">
                <p className="font-medium text-lg mb-4">{index + 1}. {question.questionText}</p>
                <div className="space-y-3">
                  {question.options.map((option) => (
                    <label key={option._id} className="flex items-center">
                      <input
                        type="radio"
                        name={`question-${question._id}`}
                        value={option.optionText}
                        className="mr-3 h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                        onChange={() => handleAnswerChange(question._id, option.optionText)}
                      />
                      <span className="text-gray-700">{option.optionText}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
            <button
              onClick={handleSubmit}
              className="w-full mt-6 py-3 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600"
            >
              Submit Quiz
            </button>
          </>
        ) : (
          <div className="text-center">
            <p className="text-xl font-semibold text-blue-600">
              You scored {score} out of {quiz.questions.length}.
            </p>
            <button
              onClick={() => navigate('/student-dashboard')}
              className="mt-6 px-6 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600"
            >
              Back to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default QuizPage;
