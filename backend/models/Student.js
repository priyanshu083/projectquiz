const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  course: { type: String, required: true },
  semester: { type: String, required: true },
  password: { type: String, required: true }, 
});

module.exports = mongoose.model('Student', studentSchema);
