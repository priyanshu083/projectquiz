import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Loader } from 'lucide-react';

const AttemptedQuizzes = ({ studentName }) => {
  const [attemptedQuizzes, setAttemptedQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/student/attempted-quizzes/${studentName}`)
      .then((res) => {
        setAttemptedQuizzes(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [studentName]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Loader className="animate-spin text-white" size={30} />
      </div>
    );
  }

  if (attemptedQuizzes.length === 0) {
    return (
      <div className="text-center mt-10 text-gray-200 italic">
        You have not attempted any quizzes yet..
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {attemptedQuizzes.map((quiz) => (
        <div
          key={quiz._id}
          className="bg-gradient-to-br from-white to-gray-100 rounded-2xl shadow-lg p-6 transition-transform duration-200 hover:scale-[1.02]"
        >
          <div className="text-sm text-gray-700 space-y-1">
            <p><span className="font-semibold">Subject:</span> {quiz.subject}</p>
            <p><span className="font-semibold">Module:</span> {quiz.module}</p>
            <p><span className="font-semibold">Total Questions:</span> {quiz.totalQuestions}</p>
          </div>
          <p className="mt-3 text-green-700 font-semibold text-lg">
            Score: {quiz.score} / {quiz.totalQuestions}
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Attempted on: {new Date(quiz.date).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
};

export default AttemptedQuizzes;
