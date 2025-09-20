const mongoose = require('mongoose');

const pollSchema = new mongoose.Schema({
  question: String,
  options: [
    { 
      text: String, 
      votes: { type: Number, default: 0 },
      correct: { type: Boolean, default: false } 
    }
  ],
  isActive: { type: Boolean, default: false },
  expectedStudents: [{ clientId: String, studentName: String }],
  startedAt: Date,
  endedAt: Date,
}, { timestamps: true });

module.exports = mongoose.model("Poll", pollSchema);