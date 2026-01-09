// Quizzes.js (Student component)
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Quizzes = () => {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    // Fetch quizzes from the backend
    const fetchQuizzes = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/faculty/quizzes');
        setQuizzes(response.data); // Store quizzes in state
      } catch (error) {
        console.error('Error fetching quizzes:', error);
      }
    };

    fetchQuizzes(); // Call the fetch function
  }, []);

  return (
    <div>
      <h2>Available Quizzes</h2>
      <ul>
        {quizzes.map((quiz) => (
          <li key={quiz._id}>
            <h3>{quiz.title}</h3>
            <p>Module: {quiz.module}</p>
            <p>Subject: {quiz.subject}</p>
            <p>Faculty: {quiz.facultyName}</p>
            {/* Link or button to start the quiz can go here */}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Quizzes;
