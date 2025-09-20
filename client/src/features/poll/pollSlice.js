//src/features/poll/pollSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentPoll: null,
  pollResults: null,
  status: "idle", // loading | success | error
};

const pollSlice = createSlice({
  name: 'poll',
  initialState,
  reducers: {
    setCurrentPoll: (state, action) => {
      state.currentPoll = action.payload;
    },
    setPollResults: (state, action) => {
      state.pollResults = action.payload;
    },
    resetPoll: (state) => {
      state.currentPoll = null;
      state.pollResults = null;
    },
  },
});

export const { setCurrentPoll, setPollResults, resetPoll } = pollSlice.actions;
export default pollSlice.reducer;
