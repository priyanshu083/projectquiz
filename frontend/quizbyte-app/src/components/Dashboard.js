import React from "react";
import { useNavigate } from "react-router-dom";
import { FaChalkboardTeacher, FaUserGraduate, FaBrain } from "react-icons/fa";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#0f2a52] text-white min-h-screen">
      {/* Navbar */}
      <nav className="bg-[#0d1f3c] py-4 px-6 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold text-white">QuizByte</h1>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-20 px-4">
        <h2 className="text-4xl font-bold mb-4">Welcome to QuizByte</h2>
        <p className="text-lg text-gray-300 mb-8">Empowering learning and teaching through engaging quizzes</p>
        <div className="flex justify-center gap-6">
          <button
            onClick={() => navigate("/faculty-login")}
            className="bg-white text-[#0f2a52] px-5 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            I am a Faculty
          </button>
          <button
            onClick={() => navigate("/student-login")}
            className="bg-white text-[#0f2a52] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            I am a Student
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 md:px-20 bg-[#112d53]">
        <h3 className="text-3xl font-bold text-center mb-12">Platform Highlights</h3>
        <div className="grid md:grid-cols-3 gap-12">
          <div className="text-center">
            <FaChalkboardTeacher size={50} className="mx-auto mb-4 text-yellow-300" />
            <h4 className="text-xl font-semibold mb-2">Easy Quiz Creation</h4>
            <p className="text-gray-300">Faculty can create custom quizzes with rich question formats and modules.</p>
          </div>
          <div className="text-center">
            <FaUserGraduate size={50} className="mx-auto mb-4 text-green-300" />
            <h4 className="text-xl font-semibold mb-2">Interactive Learning</h4>
            <p className="text-gray-300">Students engage with quizzes designed to boost understanding and retention.</p>
          </div>
          <div className="text-center">
            <FaBrain size={50} className="mx-auto mb-4 text-pink-300" />
            <h4 className="text-xl font-semibold mb-2">Performance Feedback</h4>
            <p className="text-gray-300">Students receive direct feedback based on their quiz performance.</p>
          </div>
        </div>
      </section>

      {/* Visual Call-to-Action */}
      <section className="py-20 px-4 md:px-20 bg-[#0f2a52] flex flex-col md:flex-row items-center gap-12">
        <img
          src="https://img.freepik.com/free-vector/online-test-concept-illustration_114360-7296.jpg?t=st=1718968804~exp=1718972404~hmac=615ff91c3770efb6887eb947aee435f10f885e2cfd5b2d26796a352afdc08ab0&w=740"
          alt="Learning"
          className="rounded-2xl shadow-lg w-full md:w-1/2"
        />
        <div className="md:w-1/2 text-center md:text-left">
          <h3 className="text-3xl font-bold mb-4">Bridge the Gap Between Teaching and Learning</h3>
          <p className="text-gray-300 mb-6">
            QuizByte is designed for modern classrooms — whether remote, hybrid, or physical. A streamlined experience for both faculty and students.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 md:px-20 bg-[#112d53] flex flex-col md:flex-row items-center gap-12">
  <div className="md:w-1/2 text-center md:text-left">
    <h3 className="text-3xl font-bold mb-4">Enhance Your Learning Experience</h3>
    <p className="text-gray-300 mb-6">
      At QuizByte, we believe in learning that's interactive, engaging, and insightful. Our platform is designed to complement academic journeys through intuitive quiz creation, instant feedback, and insightful performance summaries. Whether you're a student or faculty, QuizByte helps you stay ahead with meaningful assessments.
    </p>
  </div>
  <img
    src="https://img.freepik.com/free-vector/online-exams-concept-illustration_114360-8085.jpg?w=740&t=st=1718969507~exp=1718973107~hmac=55b26c298caa9be52018c663269cfe7bfa41e7efdb70f0c0c55f7fd1ab9a6b3e"
    alt="Learning Illustration"
    className="rounded-2xl shadow-lg w-full md:w-1/2"
  />
</section>

      {/* Footer */}
      <footer className="bg-[#0d1f3c] py-6 px-4 text-center text-gray-400">
        QuizByte — Empowering education through technology.
      </footer>
    </div>
  );
};

export default Dashboard;
