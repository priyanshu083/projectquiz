const Quiz = require('../models/Quiz');

exports.createQuiz = async (req, res) => {
  // Logic for faculty to create a quiz
};

exports.getQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find({ facultyName: req.user.name });
    res.json(quizzes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
