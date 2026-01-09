  const mongoose = require('mongoose');
  const bcrypt = require('bcrypt');
  
  const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    role: { type: String, enum: ['faculty', 'student'], required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    course: { type: String },
    semester: { type: String },
  });
  
  // Hash password before saving
  userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  });
  
  // Method to compare hashed passwords for login
  userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
  };
  
  module.exports = mongoose.model('User', userSchema);
  
