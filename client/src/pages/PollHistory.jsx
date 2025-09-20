import React, { useEffect, useState } from 'react';
import { getPollHistory } from '../features/poll/pollAPI';
import Question from '../components/common/Question';

function PollHistory() {
  const [polls, setPolls] = useState([]);

  useEffect(() => {
    const fetchPollHistory = async () => {
      const data = await getPollHistory();
      console.log('data:', data);
      setPolls(data);
    };

    fetchPollHistory();
  }, []);

  return (
    <div className=' p-6 bg-gray-100 min-h-screen w-full'>
      <h2 className="text-2xl  mb-6 text-gray-500">View <span className='font-semibold text-gray-800'>Poll History</span></h2>
      <div className="space-y-4">
        {polls.map((poll, index) => (
          <div key={poll._id || index}> {/* Use poll.id or fallback to index */}
            <Question poll={poll} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default PollHistory;