const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const router = express.Router();
const Student = require('../models/Student'); 
const Quiz = require('../models/Quiz'); 
const Score = require('../models/Score');

router.get('/quizzes', async (req, res) => {
  try {
    const quizzes = await Quiz.find({});
    res.json(quizzes);
  } catch (error) {
    console.error('Error fetching quizzes:', error);
    res.status(500).json({ message: 'Failed to retrieve quizzes' });
  }
});

// Route to register a new student
router.post('/register', async (req, res) => {
  const { studentName, course, semester, password } = req.body;

  if (!studentName || !course || !semester || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/;

  if (!strongPasswordRegex.test(password)) {
    return res.status(400).json({
      message:
        'Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.'
    });
  }

  try {
    const existingStudent = await Student.findOne({ studentName });
    if (existingStudent) {
      return res.status(400).json({ message: 'Student already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newStudent = new Student({
      studentName,
      course,
      semester,
      password: hashedPassword,
    });

    await newStudent.save();
    res.status(201).json({ message: 'Student registered successfully' });
  } catch (error) {
    console.error('Error registering student:', error);
    res.status(500).json({ message: 'Registration failed' });
  }
});


// Route for student login
router.post('/login', async (req, res) => {
  const { studentName, password } = req.body;

  if (!studentName || !password) {
    return res.status(400).json({ message: 'Both username and password are required' });
  }

  try {
    const student = await Student.findOne({ studentName });
    if (!student) {
      return res.status(400).json({ message: 'Student not found' });
    }

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid password' });
    }

    const token = jwt.sign(
      { studentId: student._id, studentName: student.studentName },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.status(200).json({
      message: 'Login successful',
      student: {
        studentName: student.studentName,
        course: student.course,
        semester: student.semester,
      },
      token,
    });
  } catch (error) {
    console.error('Error logging in student:', error);
    res.status(500).json({ message: 'Login failed. Please try again later.' });
  }
});

router.post('/submit-score', async (req, res) => {
  console.log('Received request to /submit-score with data:', req.body);
  const { studentName, course, semester, quizId, score } = req.body;

  try {
    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    const newScore = new Score({
      studentName,
      course,
      semester,
      quizId,
      subject: quiz.subject,
      module: quiz.module,
      totalQuestions: quiz.questions.length,
      score,
    });

    await newScore.save();
    console.log('Score submitted successfully:', newScore);
    res.status(201).json({ message: 'Score submitted successfully', score: newScore });

  } catch (error) {
    console.error('Error submitting score:', error);
    res.status(500).json({ message: 'Failed to submit score. Please try again.' });
  }
});

router.get('/scores', async (req, res) => {
  const { studentName } = req.query;

  try {
    const scores = await Score.find({ studentName })
      .populate('quizId', 'subject module facultyName')
      .sort({ date: -1 });

    res.status(200).json(scores);
  } catch (error) {
    console.error("Error fetching scores:", error);
    res.status(500).json({ message: "Failed to fetch attempted quizzes" });
  }
});

router.get('/attempted-quizzes/:studentName', async (req, res) => {
  try {
    const { studentName } = req.params;
    const quizzes = await Score.find({ studentName }).sort({ attemptedAt: -1 });
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch attempted quizzes' });
  }
});

module.exports = router;
