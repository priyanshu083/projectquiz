const express = require('express');
const Quiz = require('../models/Quiz'); // Ensure this path is correct based on your setup

const router = express.Router();

// @route   GET /api/quizzes
// @desc    Fetch all quizzes with faculty names
// @access  Public
router.get('/', async (req, res) => {
  try {
    // Fetch all quizzes with selected fields
    const quizzes = await Quiz.find({}, 'subject module facultyName questions');
    res.json(quizzes);
  } catch (error) {
    console.error("Error fetching quizzes:", error);
    res.status(500).json({ message: 'Server error, unable to retrieve quizzes' });
  }
});

// @route   POST /api/quizzes
// @desc    Create a new quiz with dynamic faculty name
// @access  Public (modify if authentication required)
router.post('/', async (req, res) => {
  const { subject, module, questions, facultyName } = req.body;

  try {
    const newQuiz = new Quiz({
      subject,
      module,
      questions,
      facultyName, // Saving the dynamic faculty name from request
    });

    await newQuiz.save();
    res.status(201).json(newQuiz);
  } catch (error) {
    console.error("Error creating quiz:", error);
    res.status(500).json({ message: 'Failed to create quiz' });
  }
});

module.exports = router;
