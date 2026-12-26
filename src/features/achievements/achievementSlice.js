
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  byUser: {},
};

const achievementSlice = createSlice({
  name: "achievements",

  initialState,

  reducers: {
    unlockAchievement: (state, action) => {

      const { userId, achievement } = action.payload;

      // Fix old LocalStorage structure
      if (!state.byUser) {
        state.byUser = {};
      }

      // Migrate previously saved achievements, if any
      if (!state.byUser[userId]) {
        state.byUser[userId] = Array.isArray(state.unlocked)
          ? state.unlocked
          : [];
      }

      // Check for duplicate achievement
      const exists = state.byUser[userId].some(
        (item) => item.id === achievement.id
      );

      // Save new achievement
      if (!exists) {
        state.byUser[userId].push(achievement);
      }

      // Remove old structure after migration
      delete state.unlocked;
    },
  },
});

export const { unlockAchievement } = achievementSlice.actions;

export default achievementSlice.reducer;
