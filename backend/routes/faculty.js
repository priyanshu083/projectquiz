const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Faculty = require('../models/facultySchema');
const Quiz = require('../models/Quiz');
const Score = require('../models/Score'); 
const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET;

router.post('/register', async (req, res) => {
  console.log('Received request to /register with data:', req.body);
  const { name, password } = req.body;

  const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/;

  if (!strongPasswordRegex.test(password)) {
    return res.status(400).json({
      message: 'Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.',
    });
  }

  try {
    const existingFaculty = await Faculty.findOne({ name });
    if (existingFaculty) {
      console.log('Faculty already exists:', name);
      return res.status(400).json({ message: 'Faculty already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newFaculty = new Faculty({ name, passwordHash });
    await newFaculty.save();

    console.log('Faculty registered successfully:', name);
    res.status(201).json({ message: 'Faculty registered successfully' });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Failed to register faculty. Please try again later.' });
  }
});

router.post('/login', async (req, res) => {
  const { name, password } = req.body;
  try {
    const faculty = await Faculty.findOne({ name });
    if (!faculty) {
      console.log('Faculty not found:', name);
      return res.status(404).json({ message: 'Faculty not found' });
    }
    const isPasswordValid = await bcrypt.compare(password, faculty.passwordHash);
    if (!isPasswordValid) {
      console.log('Invalid credentials for:', name);
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ name: faculty.name }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, facultyName: faculty.name });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Login failed. Please try again later.' });
  }
});

router.post('/create-quiz', async (req, res) => {
  const { subject, module, questions, facultyName } = req.body;
  try {
    const faculty = await Faculty.findOne({ name: facultyName });
    if (!faculty) {
      console.log('Faculty not found:', facultyName);
      return res.status(404).json({ message: 'Faculty not found' });
    }
    const newQuiz = new Quiz({
      subject,
      module,
      questions,
      facultyName: faculty.name,
      facultyId: faculty._id,
    });
    await newQuiz.save();
    console.log('Quiz created successfully:', newQuiz);
    res.status(201).json({ message: 'Quiz created successfully', quiz: newQuiz });
  } catch (error) {
    console.error('Error creating quiz:', error);
    res.status(500).json({ message: 'Failed to create quiz. Please try again.' });
  }
});

router.get('/quizzes', async (req, res) => {
  const { facultyName } = req.query;

  if (!facultyName) {
    return res.status(400).json({ message: 'Faculty name is required.' });
  }

  try {
    const quizzes = await Quiz.find({ facultyName }); 
    console.log("Quizzes found:", quizzes);

    res.status(200).json(quizzes); 
  } catch (error) {
    console.error('Error fetching quizzes:', error);
    res.status(500).json({ message: 'Failed to fetch quizzes. Please try again later.' });
  }
});

router.put('/update-quiz/:quizId', async (req, res) => {
  console.log('Received request to /update-quiz with ID:', req.params.quizId, 'and data:', req.body);
  const { quizId } = req.params;
  const { subject, module, questions } = req.body;
  try {
    const updatedQuiz = await Quiz.findByIdAndUpdate(
      quizId,
      { subject, module, questions },
      { new: true }
    );
    if (!updatedQuiz) {
      console.log('Quiz not found:', quizId);
      return res.status(404).json({ message: 'Quiz not found' });
    }
    console.log('Quiz updated successfully:', updatedQuiz);
    res.json({ message: 'Quiz updated successfully', quiz: updatedQuiz });
  } catch (error) {
    console.error('Error updating quiz:', error);
    res.status(500).json({ message: 'Failed to update quiz. Please try again.' });
  }
});

router.delete('/delete-quiz/:quizId', async (req, res) => {
  console.log('Received request to /delete-quiz with ID:', req.params.quizId);
  const { quizId } = req.params;
  try {
    const deletedQuiz = await Quiz.findByIdAndDelete(quizId);
    if (!deletedQuiz) {
      console.log('Quiz not found for deletion:', quizId);
      return res.status(404).json({ message: 'Quiz not found' });
    }
    console.log('Quiz deleted successfully:', deletedQuiz);
    res.json({ message: 'Quiz deleted successfully' });
  } catch (error) {
    console.error('Error deleting quiz:', error);
    res.status(500).json({ message: 'Failed to delete quiz. Please try again.' });
  }
});

router.get('/scores', async (req, res) => {
  const { facultyName } = req.query;
  
  try {
    // Ensure faculty exists
    const faculty = await Faculty.findOne({ name: facultyName });
    if (!faculty) {
      return res.status(404).json({ message: 'Faculty not found' });
    }

    // Find quizzes created by this faculty
    const facultyQuizzes = await Quiz.find({ facultyName }).select('_id');
    const quizIds = facultyQuizzes.map(quiz => quiz._id);

    // Find scores for these quizzes
    const scores = await Score.find({ quizId: { $in: quizIds } })
      .populate('quizId', 'quizTitle subject module') // populate required quiz details
      .sort({ date: -1 });
      console.log("Fetched scores:", scores);
      res.status(200).json({ scores }); // ✅ wraps scores in an object
    } catch (error) {
    console.error('Error fetching student scores:', error);
    res.status(500).json({ message: 'Failed to fetch student scores.' });
  }
});

module.exports = router;
