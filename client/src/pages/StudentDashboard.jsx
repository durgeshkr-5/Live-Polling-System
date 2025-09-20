import React, { useEffect, useState } from "react";
import Logo from "../components/common/Logo";
import { v4 as uuidv4 } from "uuid";
import socket from "../socket";
import { useNavigate } from "react-router-dom";

const StudentDashboard = () => {
  const [name, setName] = useState("");
  const [userId, setUserId] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const id = uuidv4();
    setUserId(id);

    socket.on("connect", () => {
      console.log("✅ Socket connected:", socket.id);
    });

    return () => {
      socket.off("connect");
    };
  }, []);

  function handleOnContinue() {
    if (!name) {
      alert("Please enter your name");
      return;
    }

    console.log("▶️ Student joined:", name);

    // Register student on backend and automatically join "students" room
    socket.emit("new-student", { clientId: userId, studentName: name });

    // Redirect to polling page where they will automatically receive polls
    navigate("/polling");
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* Logo */}
      <Logo />

      {/* Title & Subtitle */}
      <div className="max-w-3xl text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          Let’s Get Started
        </h1>
        <p className="mt-4 text-lg text-gray-600 leading-relaxed">
          Enter your name to <strong>join the live poll</strong> and participate
          with your classmates.
        </p>
      </div>

      {/* Name Input */}
      <div className="max-w-md mx-auto mb-8">
        <label
          htmlFor="name"
          className="block text-left text-lg font-medium text-gray-900 mb-2"
        >
          Enter your Name
        </label>
        <input
          type="text"
          id="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className="w-full p-4 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900"
        />
      </div>

      {/* Continue Button */}
      <div className="flex justify-center">
        <button
          onClick={handleOnContinue}
          type="button"
          className="px-8 py-4 rounded-full text-white font-medium text-lg bg-gradient-to-r from-purple-600 to-indigo-600 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default StudentDashboard;
