import React, { useState, useEffect } from "react";
import socket from "../socket"; // Centralized socket instance
import Logo from "./common/Logo";
import { useNavigate } from "react-router-dom";

function PollingQuestion() {
  const [poll, setPoll] = useState(null); // Active poll
  const [selectedOption, setSelectedOption] = useState(null); // Selected option
  const [timeLeft, setTimeLeft] = useState(0); // Countdown timer
  const [hasVoted, setHasVoted] = useState(false); // Track if user has voted
  const navigate = useNavigate();

  // Listen for poll events
  useEffect(() => {
    // Poll started
    socket.on("pollStarted", (pollData) => {
      console.log("Poll Started:", pollData);
      setPoll(pollData);
      setSelectedOption(null); // Reset previous selection
      setTimeLeft(60); // Start 60s timer
    });

    // Poll ended
    socket.on("pollEnded", () => {
      setPoll(null);
      setSelectedOption(null);
      setTimeLeft(0);
    });

    return () => {
      socket.off("pollStarted");
      socket.off("pollEnded");
    };
  }, []);

  // Countdown timer
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else {
      setTimeLeft(0);
    }
  }, [timeLeft]);

  // Submit vote
  const handleSubmit = () => {
    if (selectedOption === null) {
      alert("Please select an option!");
      return;
    }
    setHasVoted(true);
    socket.emit("vote", { pollId: poll._id, optionIndex: selectedOption });
    alert("✅ Your vote has been submitted!");

    if(hasVoted){
      navigate('/poll-result', { state: { poll, hasVoted:true } });
    }

  };

  // Waiting for poll UI
  if (!poll || !poll.question || !poll.options) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <Logo />
        <div className="text-center">
          <div className="text-purple-600 text-4xl font-bold mb-4">
            <div className="loader ease-linear rounded-full border-8 border-t-white border-purple-700 h-16 w-16 mx-auto mb-4 animate-spin m-6"></div>
          </div>
          <p className="text-gray-600 text-lg">
            Wait for the teacher to ask questions...
          </p>
        </div>
      </div>
    );
  }

  // Active poll UI
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="max-w-3xl w-full bg-white shadow-md rounded-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold text-gray-900">Question 1</h1>
          <div className="text-red-500 font-medium text-lg">⏱ {timeLeft}s</div>
        </div>

        <h2 className="text-lg font-semibold text-gray-800 mb-6">{poll.question}</h2>

        <div className="space-y-4">
          {poll.options.map((option, index) => (
            <div
              key={index}
              className={`flex items-center p-3 border rounded-lg cursor-pointer ${
                selectedOption === index ? "border-purple-600 bg-purple-50" : "border-gray-300"
              }`}
              onClick={() => setSelectedOption(index)}
            >
              <div className="w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center font-medium mr-3">
                {index + 1}
              </div>
              <span className="text-gray-800">{option.text}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 text-right">
          <button
            onClick={handleSubmit}
            disabled={selectedOption === null}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium px-6 py-2 rounded-full shadow-md hover:shadow-lg transition-all"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

export default PollingQuestion;
