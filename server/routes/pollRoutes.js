const express = require('express');
const { createPoll, getActivePoll, getPollHistory } = require('../controllers/pollController');
const router = express.Router();

router.post('/', createPoll);        // Create a new poll
router.get('/active', getActivePoll); // Get currently active poll
router.get('/history', getPollHistory); // Get all past polls

module.exports = router;
