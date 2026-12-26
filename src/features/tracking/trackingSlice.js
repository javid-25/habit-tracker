
import { createSlice } from "@reduxjs/toolkit";

const trackingSlice = createSlice({
  name: "tracking",

  initialState: {
    records: [],
  },

  reducers: {
    toggleCompletion: (state, action) => {
      const { habitId, userId, date } = action.payload;

      const existing = state.records.find(
        (record) =>
          record.habitId === habitId &&
          record.userId === userId &&
          record.date === date
      );

      if (existing) {
        existing.completed = !existing.completed;
      } else {
        state.records.push({
          habitId,
          userId,
          date,
          completed: true,
        });
      }
    },
  },
});

export const { toggleCompletion } = trackingSlice.actions;

export default trackingSlice.reducer;
