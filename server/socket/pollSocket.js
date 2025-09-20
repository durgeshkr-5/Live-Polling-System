const Poll = require("../models/Poll");
const Response = require("../models/Response");
const { startTimer, clearTimer } = require("../utils/timer");

function pollSocket(io) {
  const pollTimers = new Map();

  io.on("connection", (socket) => {
    console.log("🟢 New user connected:", socket.id);

    // Register new student
    socket.on("new-student", async (user) => {
      socket.data.clientId = user.clientId;
      socket.data.studentName = user.studentName;

      // Join all students to a common "students" room
      socket.join("students");

      console.log(`👨‍🎓 Student connected: ${user.studentName} (${user.clientId})`);
    });

    // Create poll
    socket.on("createPoll", async ({ question, options }, callback) => {
      try {
        const poll = await Poll.create({
          question,
          options: options.map((opt) => ({
            text: opt.text,
            votes: 0,
            correct: opt.correct === "yes",
          })),
          isActive: false,
        });

        console.log("📝 Poll Created:", poll);

        callback({ success: true, poll });
      } catch (err) {
        console.error("Error creating poll:", err);
        callback({ success: false, error: "Failed to create poll." });
      }
    });

    // Teacher starts poll
    socket.on("startPoll", async ({ pollId }) => {
      try {
        const poll = await Poll.findById(pollId);
        if (!poll) {
          console.error("Poll not found.");
          socket.emit("pollError", "Poll not found.");
          return;
        }

        poll.isActive = true;
        poll.startedAt = new Date();
        poll.endedAt = null;
        await poll.save();

        console.log("📢 Poll Started:", poll);

        // Broadcast poll to all active students
        io.to("students").emit("pollStarted", poll);

        // Start 60-second timer
        const timer = setTimeout(async () => {
          await endPoll(io, pollId, pollTimers, "timeout");
        }, 60000);

        pollTimers.set(pollId.toString(), timer);
      } catch (err) {
        console.error("Error starting poll:", err);
        socket.emit("pollError", "Failed to start poll.");
      }
    });

    // Student votes
    socket.on("vote", async ({ pollId, optionIndex }) => {
      console.log("Vote received:", { pollId, optionIndex, student: socket.data.studentName });
      try {
        const existingVote = await Response.findOne({
          poll: pollId,
          clientId: socket.data.clientId,
        });

        if (existingVote) {
          socket.emit("voteError", "You already voted!");
          return;
        }

        await Response.create({
          poll: pollId,
          clientId: socket.data.clientId,
          studentName: socket.data.studentName,
          optionIndex,
        });

        await Poll.updateOne(
          { _id: pollId },
          { $inc: { [`options.${optionIndex}.votes`]: 1 } }
        );

        const updatedPoll = await Poll.findById(pollId);

        // Broadcast live poll updates to all students
        io.to("students").emit("pollUpdate", updatedPoll);

        // End poll if all expected students have voted
        if (updatedPoll.expectedStudents.length > 0) {
          const totalResponses = await Response.countDocuments({ poll: pollId });
          if (totalResponses >= updatedPoll.expectedStudents.length) {
            await endPoll(io, pollId, pollTimers, "all_answered");
          }
        }
      } catch (err) {
        console.error("Vote error:", err);
        socket.emit("voteError", "Failed to submit vote.");
      }
    });

    socket.on("disconnect", () => {
      console.log("❌ User disconnected:", socket.id);
    });
  });
}

// Helper to end poll
async function endPoll(io, pollId, pollTimers, reason) {
  const poll = await Poll.findById(pollId);
  if (!poll || !poll.isActive) return;

  poll.isActive = false;
  poll.endedAt = new Date();
  await poll.save();

  clearTimer(pollTimers, pollId);

  // Broadcast poll ended to all students
  io.to("students").emit("pollEnded", { poll, reason });
}

module.exports = pollSocket;
