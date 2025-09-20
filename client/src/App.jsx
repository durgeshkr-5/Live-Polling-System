
import { Routes,Route } from 'react-router-dom'
import './App.css'
import Dashboard from './pages/Dashboard'
import StudentDashboard from './pages/StudentDashboard'
import TeacherDashboard from './pages/TeacherDashboard'
import { useEffect } from 'react';
import socket from './socket'
import PollingQuestion from './components/PollingQuestion'
import PollView from './pages/PollView'
import PollHistory from './pages/PollHistory'
import PollResult from './components/PollResult'



function App() {
   useEffect(() => {
    socket.on("connect", () => {
      console.log("✅ Connected to server, ID:", socket.id);
    });

    socket.on("connect_error", (err) => {
      console.error(" Connection failed:", err.message);
    });

    // cleanup
    return () => {
      socket.off("connect");
      socket.off("connect_error");
    };
  }, []);

  return (
    <>
      <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path='/dashboard/teacher' element={<TeacherDashboard />} />
          <Route path='/dashboard/student' element={<StudentDashboard />} />
          <Route path='/polling' element={<PollingQuestion />} />
          <Route path='/poll-view' element={<PollView />} />
          <Route path='/poll-result' element={<PollResult />} />
          <Route path='/poll-history' element={<PollHistory />} />
      </Routes>
    </>
  )
}

export default App
