const mongoose = require('mongoose');

const responseSchema = new mongoose.Schema({
  poll: { type: mongoose.Schema.Types.ObjectId, ref: "Poll" },
  clientId: String,
  studentName: String,
  optionIndex: Number
}, { timestamps: true });

// Prevent duplicate votes: one clientId per poll
responseSchema.index({ poll: 1, clientId: 1 }, { unique: true });

module.exports = mongoose.model("Response", responseSchema);
