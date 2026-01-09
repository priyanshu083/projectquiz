import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import FacultyLogin from './components/FacultyLogin';
import StudentLogin from './components/StudentLogin';
import FacultyDashboard from './components/FacultyDashboard'; 
import StudentDashboard from './components/StudentDashboard';
import FacultyRegister from './components/FacultyRegister';
import QuizPage from './components/QuizPage';
import StudentRegister from './components/StudentRegister';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/faculty-login" element={<FacultyLogin />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/faculty-dashboard" element={<FacultyDashboard />} />
        <Route path="/faculty-register" element={<FacultyRegister />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/student-register" element={<StudentRegister />} />
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
    </Router>
  );
};

export default App;
