import React, { useState, useEffect } from "react";
import socket from "../socket";

function PollResult({ poll, hasVoted }) {
    console.log("PollResult props:", { poll, hasVoted });
  const [results, setResults] = useState([]);

  useEffect(() => {
    // Listen for live updates
    socket.on("pollUpdate", (updatedPoll) => {
      setResults(updatedPoll.options);
    });

    // Initial results if poll exists
    if (poll) {
      setResults(poll.options);
    }

    return () => {
      socket.off("pollUpdate");
    };
  }, [poll]);

  if (!poll) {
    return <div className="text-gray-600">No poll available</div>;
  }

  // Student can only see results after voting
  if (!hasVoted && !poll.isTeacherView) {
    return <div className="text-gray-600">Submit your vote to see results</div>;
  }

  return (
    <div className="max-w-3xl w-full bg-white shadow-md rounded-lg p-6 mt-4">
      <h2 className="text-lg font-semibold mb-4">Poll Results</h2>
      <div className="space-y-3">
        {results.map((option, index) => {
          const totalVotes = results.reduce((acc, opt) => acc + opt.votes, 0);
          const percentage = totalVotes ? ((option.votes / totalVotes) * 100).toFixed(0) : 0;
          return (
            <div key={index} className="flex justify-between items-center">
              <span>{option.text}</span>
              <span className="font-bold">{option.votes} ({percentage}%)</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default PollResult;
