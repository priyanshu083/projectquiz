// CreateQuiz.js (Faculty component)
import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const CreateQuiz = () => {
  const [quizData, setQuizData] = useState({
    title: '',
    module: '',
    subject: '',
    facultyName: '',
    questions: [],
  });

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setQuizData({ ...quizData, [name]: value });
  };

  // Handle adding questions to the quiz
  const addQuestion = () => {
    const questionText = prompt('Enter question text');
    setQuizData({
      ...quizData,
      questions: [...quizData.questions, { questionText }],
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/faculty/create', quizData);
      toast.success('Quiz created successfully!');
    } catch (error) {
      console.error('Error saving quiz:', error);
      toast.error('Failed to create quiz');
    }
  };

  return (
    <div>
      <h2>Create a Quiz</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          value={quizData.title}
          onChange={handleChange}
          placeholder="Quiz Title"
          required
        />
        <input
          type="text"
          name="module"
          value={quizData.module}
          onChange={handleChange}
          placeholder="Module"
          required
        />
        <input
          type="text"
          name="subject"
          value={quizData.subject}
          onChange={handleChange}
          placeholder="Subject"
          required
        />
        <input
          type="text"
          name="facultyName"
          value={quizData.facultyName}
          onChange={handleChange}
          placeholder="Your Name"
          required
        />
        <button type="button" onClick={addQuestion}>
          Add Question
        </button>
        <button type="submit">Create Quiz</button>
      </form>
    </div>
  );
};

export default CreateQuiz;
