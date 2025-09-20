import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Question from '../components/common/Question';
import socket from '../socket';

const PollView = () => {
  const navigate = useNavigate();

  const [poll, setPoll] = useState(null); // State to store the active poll
  const [responses, setResponses] = useState([]); // State to store live responses


useEffect(() => {
  socket.on("connect", () => {
    console.log("✅ Socket connected with ID:", socket.id);
  });

  return () => socket.off("connect");
}, []);



  useEffect(() => {
    // console.log("Socket connected:", socket.connected);
    // Listen for the "pollStarted" event
    console.log("Setting up socket listeners in PollView");
    socket.on("pollStarted", (pollData) => {
      setPoll(pollData);
      console.log("Poll Started:", pollData);
    });

    // Listen for live poll updates
    // socket.on("pollUpdate", (updatedPoll) => {
    //   setPoll(updatedPoll);
    //   console.log("Poll Updated:", updatedPoll);
    // });

    // Listen for poll ended
    // socket.on("pollEnded", ({ poll, reason }) => {
    //   setPoll(null);
    //   console.log("Poll Ended:", reason);
    // });

    // Cleanup listeners on unmount
    return () => {
      socket.off("pollStarted");
      // socket.off("pollUpdate");
      // socket.off("pollEnded");
    };
  }, []);

  return (
    <div>
        {/* Poll History */}
        <div>
            <button onClick={() => navigate('/poll-history')}>Poll History</button>
        </div>
        <div>
            <Question poll={poll} />
        </div>

    </div>
  );
};

export default PollView;