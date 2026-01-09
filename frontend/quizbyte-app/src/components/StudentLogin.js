import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const StudentLogin = () => {
  const [isRegistering, setIsRegistering] = useState(false); // State to toggle between login and register
  const [studentName, setStudentName] = useState('');
  const [course, setCourse] = useState('');
  const [semester, setSemester] = useState('');
  const [password, setPassword] = useState(''); // Used for both login and registration
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/student/login', {
        studentName,
        password,
      });
      // Store student details in localStorage
      localStorage.setItem('studentName', res.data.student.studentName);
      localStorage.setItem('studentCourse', res.data.student.course);
      localStorage.setItem('studentSemester', res.data.student.semester);

      toast.success(`Welcome ${res.data.student.studentName}`)
      navigate('/student-dashboard');
    } catch (error) {
      setMessage('Invalid login credentials');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/;

    if (!strongPasswordRegex.test(password)) {
      toast.error("Password must be at least 8 characters and include uppercase, lowercase, number, and special character.");
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/student/register', {
      studentName,
      course,
      semester,
      password,
    });
    toast.success(res.data.message);
    setIsRegistering(false);
    setStudentName('');
    setCourse('');
    setSemester('');
    setPassword('');
  } catch (error) {
      const msg = error.response?.data?.message || 'Registration failed. Please try again.';
      console.error('Registration error:', msg);
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f2a52]">
      <button
  onClick={() => navigate('/')}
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

      <form
        onSubmit={isRegistering ? handleRegister : handleLogin}
        className="bg-white p-6 rounded-lg shadow-lg w-[35%] "
      >
        <h2 className="text-2xl font-bold mb-4 text-center">
          {isRegistering ? 'Student Registration' : 'Student Login'}
        </h2>
        {message && <p className="text-center text-red-500">{message}</p>}
        <div className="mb-4">
          <label className="block text-gray-700">Name</label>
          <input
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded"
          />
        </div>
        {isRegistering && (
          <>
            <div className="mb-4">
              <label className="block text-gray-700">Course</label>
              <input
                type="text"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded"
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">Semester</label>
              <input
                type="text"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded"
              />
            </div>
          </>
        )}
        <div className="mb-4">
          <label className="block text-gray-700">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-[#0f2a52] text-white py-2 rounded hover:bg-blue-800 transition duration-300"
        >
          {isRegistering ? 'Register' : 'Login'}
        </button>
        <p className="text-center text-gray-600 mt-4">
          {isRegistering ? (
            <>
              Already have an account?{' '}
              <span
                onClick={() => setIsRegistering(false)}
                className="text-blue-700 cursor-pointer"
              >
                Login here
              </span>
            </>
          ) : (
            <>
              New student?{' '}
              <span
                onClick={() => setIsRegistering(true)}
                className="text-blue-700 cursor-pointer"
              >
                Register here
              </span>
            </>
          )}
        </p>
      </form>
    </div>
  );
};

export default StudentLogin;
