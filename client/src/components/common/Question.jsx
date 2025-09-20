import React from 'react';

function Question({poll}) {
//   const poll = {
//     question: "Which planet is known as the Red Planet?",
//     options: [
//       { id: 1, text: "Mars", votes: 75 },
//       { id: 2, text: "Venus", votes: 5 },
//       { id: 3, text: "Jupiter", votes: 5 },
//       { id: 4, text: "Saturn", votes: 15 },
//     ],
//   };
console.log("Question ",poll);
 if (!poll || !poll.options || poll.options.length === 0) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">No Poll Data Available</h2>
      </div>
    );
  }

  const totalVotes = poll.options.reduce((sum, option) => sum + option.votes, 0);

  return (
    <div key={poll._id} className="h-screen w-full flex flex-col items-center justify-center bg-gray-50">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800 ">Question</h2>
      <div className="w-[60%] max-w-md border border-gray-300 rounded-lg shadow-md overflow-hidden bg-white">
        {/* Question Header */}
        <div className="bg-gray-800 text-white px-4 py-3 text-sm font-medium">
          {poll.question}
        </div>

        {/* Options List */}
        <div className="p-4 space-y-3">
          {poll.options.map((opt) => {
            const percentage = ((opt.votes / totalVotes) * 100).toFixed(1);
            const isCorrect = opt.id === 1; // Mars is correct

            return (
              <div key={opt.id} className="relative h-10 bg-gray-100 rounded-md overflow-hidden">
                {/* Filled Bar (Color) */}
                <div
                  className={`absolute top-0 left-0 h-full rounded-md flex items-center bg-purple-600`}
                  style={{ width: `${percentage}%` }}
                >
                  {/* Inner content aligned within filled area */}
                  <div className="flex items-center h-full px-3 w-full justify-between">
                    {/* Left: Circle + Text */}
                    <div className="flex items-center space-x-2">
                      <div className="w-5 h-5 flex items-center justify-center rounded-full bg-white bg-opacity-30 text-purple-700 text-xs font-bold">
                        {opt.id}
                      </div>
                      <span className="text-white text-sm font-medium whitespace-nowrap">
                        {opt.text}
                      </span>
                    </div>

                    {/* Right: Percentage (aligned to right edge of filled bar) */}
                    <span className="text-white text-sm font-medium whitespace-nowrap">
                      {percentage}%
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Question;