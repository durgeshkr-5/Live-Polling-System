
import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../components/common/Logo';

function Dashboard(){
  const [selectedRole, setSelectedRole] = useState(null);


  const handleRoleSelect = (role) => {
    setSelectedRole(role);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* Logo */}
      <Logo />

      {/* Title & Subtitle */}
      <div className="max-w-3xl text-center mb-12 mt-4">
        <h1 className="text-2xl md:text-3xl   text-black-400 leading-tight">
          Welcome to the <span className="text-black-600 font-semibold">Live Polling System</span>
        </h1>
        <p className="mt-1 text-lg text-gray-600">
          Please select the role that best describes you to begin using the live polling system
        </p>
      </div>

      {/* Role Selection Cards */}
      <div className="flex flex-col md:flex-row gap-6 max-w-4xl mx-auto mb-10">
        {/* Student Card */}
        <button
          onClick={() => handleRoleSelect('student')}
          className={`flex-1  p-6 border-2 rounded-xl transition-all duration-200 transform hover:scale-102 ${
            selectedRole === 'student'
              ? 'border-blue-500  shadow-md'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <h3 className="text-xl font-semibold text-gray-900  text-start">I'm a Student</h3>
          <p className="text-gray-600 text-start">
            Lorem ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </button>

        {/* Teacher Card */}
        <button
          onClick={() => handleRoleSelect('teacher')}
          className={`flex-1 p-6 border-2 rounded-xl transition-all duration-200 transform hover:scale-102 ${
            selectedRole === 'teacher'
              ? 'border-blue-500  shadow-md'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <h3 className="text-xl font-semibold text-gray-900  text-start">I'm a Teacher</h3>
          <p className="text-gray-600 text-start">
            Submit answers and view live poll results in real-time.
          </p>
        </button>
      </div>

      {/* Continue Button */}
      <div className="flex justify-center">
        <Link
          to={selectedRole ? `/dashboard/${selectedRole}` : '#'}
          disabled={!selectedRole}
          className={`px-8 py-4 rounded-full text-white font-medium text-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 ${
            selectedRole
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 cursor-pointer shadow-lg'
              : 'bg-gray-400 cursor-not-allowed opacity-70'
          }`}
        >
          Continue
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;