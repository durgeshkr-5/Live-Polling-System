
//controllers/pollController.js
const Poll = require('../models/Poll');

exports.createPoll = async (req, res) => {
  const { question, options } = req.body;
  const poll = await Poll.create({
    question,
    options: options.map(text => ({ text })),
    teacherName
  });
  res.json(poll);
};

exports.getActivePoll = async (req, res) => {
  const poll = await Poll.findOne({ isActive: true }).sort({ createdAt: -1 });
  res.json(poll);
};

exports.getPollHistory = async (req, res) => {
  console.log("Fetching poll history");
  const polls = await Poll.find().sort({ createdAt: -1 });
  res.json(polls);
};
