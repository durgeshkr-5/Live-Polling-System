
import React, { useState } from "react";
import Logo from "../components/common/Logo";
import socket from "../socket";
import { useNavigate } from "react-router-dom";

function TeacherDashboard() {
  const navigate = useNavigate();
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState([
    { id: "1", text: "", correct: "" }
    
  ]);

  const handleOptionChange = (id, field, value) => {
    setOptions((prev) =>
      prev.map((opt) =>
        opt.id === id ? { ...opt, [field]: value } : opt
      )
    );
  };

  const addOption = () => {
    setOptions((prev) => [
      ...prev,
      { id: prev.length + 1, text: "", correct: "no" },
    ]);
  };

  function handleOnAskQuestion(){
    // console.log("Question Asked");
    // console.log(`Question: ${question}`);
    // options.forEach(opt => {
    //   console.log(`Option ${opt.id}: ${opt.text}, Correct: ${opt.correct}`);
    // });

     // Emit the poll data to the backend
  socket.emit("createPoll", { question, options }, (response) => {
    if (response.success) {
      console.log("Poll Created:", response.poll);

      // Emit an event to start the poll immediately
      socket.emit("startPoll", { pollId: response.poll._id });
      console.log("Navigating to Poll View...");
      
      setTimeout(() => {
        navigate('/poll-view');
      },1000)
    } else {
      console.error("Error creating poll:", response.error);
    }
  });
  }

  return (
    <div className="min-h-screen w-[70vw] bg-white px-8 py-6 flex flex-col ms-9">
      {/* Header */}
     <Logo />

      {/* Title */}
      <div className="mt-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Let’s <span className="font-extrabold">Get Started</span>
        </h1>
        <p className="text-gray-500 mt-2 max-w-xl">
          you’ll have the ability to create and manage polls, ask questions, and
          monitor your students' responses in real-time.
        </p>
      </div>

      {/* Question input */}
      <div className="mt-8">
        <label className="block text-gray-900 font-semibold mb-2">
          Enter your question
        </label>
        <div className="flex justify-between mb-2">
          <span></span>
          <button className="border px-3 py-1 rounded text-sm text-gray-700 flex items-center space-x-1">
            <span>60 seconds</span>
            <span>▼</span>
          </button>
        </div>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Enter your question..."
          className="w-full h-28 border border-gray-200 rounded-md p-3 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 bg-gray-50"
        />
        <div className="text-right text-gray-400 text-sm">0/100</div>
      </div>

      {/* Options */}
      <div className="mt-6">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-semibold text-gray-900">Edit Options</h2>
          <h2 className="font-semibold text-gray-900">Is it Correct?</h2>
        </div>

        {options.map((opt) => (
          <div key={opt.id} className="flex items-center mb-3 space-x-4">
            <div className="flex items-center space-x-2 flex-1">
              <div className="w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center text-sm font-medium">
                {opt.id}
              </div>
              <input
                type="text"
                value={opt.text}
                onChange={(e) =>
                  handleOptionChange(opt.id, "text", e.target.value)
                }
                className="flex-1 border rounded-md px-3 py-2 focus:outline-none bg-gray-50"
              />
            </div>
            <div className="flex items-center space-x-4">
              <label className="flex items-center space-x-1">
                <input
                  type="radio"
                  name={`correct-${opt.id}`}
                  checked={opt.correct === "yes"}
                  onChange={() => handleOptionChange(opt.id, "correct", "yes")}
                  className="text-purple-600 focus:ring-purple-500"
                />
                <span>Yes</span>
              </label>
              <label className="flex items-center space-x-1">
                <input
                  type="radio"
                  name={`correct-${opt.id}`}
                  checked={opt.correct === "no"}
                  onChange={() => handleOptionChange(opt.id, "correct", "no")}
                  className="text-purple-600 focus:ring-purple-500"
                />
                <span>No</span>
              </label>
            </div>
          </div>
        ))}

        <button
          onClick={addOption}
          className="mt-2 border border-purple-600 text-purple-600 px-3 py-1 rounded-md text-sm"
        >
          + Add More option
        </button>
      </div>

      {/* Footer Button */}
      <div className="mt-auto flex justify-end pt-6">
        <button 
        onClick={handleOnAskQuestion}
        className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-medium px-6 py-2 rounded-full shadow-md">
          Ask Question
        </button>
      </div>
    </div>
  );
}

export default TeacherDashboard;
