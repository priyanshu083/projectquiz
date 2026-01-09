import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const FacultyRegister = () => {
  const [facultyName, setFacultyName] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/;

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!strongPasswordRegex.test(password)) {
    toast.error("Password must be at least 8 characters and include uppercase, lowercase, number, and special character.");
    return;
  }

  try {
    const response = await axios.post('http://localhost:5000/api/faculty/register', {
      name: facultyName,
      password,
    });

    toast.success('Registration successful!');
    navigate('/faculty-login'); 
  } catch (error) {
    if (error.response && error.response.data && error.response.data.message) {
      toast.error(error.response.data.message);  
    } else {
      toast.error('Registration failed. Please try again.');
    }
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

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-lg w-[35%]">
        <h2 className="text-2xl font-bold mb-4 text-center">Faculty Registration</h2>

        <div className="mb-4">
          <label className="block text-gray-700">Name</label>
          <input
            type="text"
            value={facultyName}
            onChange={(e) => setFacultyName(e.target.value)}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded"
          />
        </div>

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
          Register
        </button>
        

        {message && (
          <div className="mt-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-md">
            {message}
          </div>
        )}

        <div className="mt-4 text-center">
            <p className='inline pr-1'>Already have a account?</p>
              <Link to="/faculty-login" className="text-blue-700 hover:underline">
                Login here
              </Link>
          </div>
      </form>
    </div>
  );
};

export default FacultyRegister;
