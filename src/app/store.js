import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import habitReducer from "../features/habits/habitSlice";
import trackingReducer from "../features/tracking/trackingSlice";
import achievementReducer from "../features/achievements/achievementSlice";

const savedState = JSON.parse(
  localStorage.getItem("habitTracker")
);

export const store = configureStore({
  reducer: {
    auth: authReducer,
    habits: habitReducer,
    tracking: trackingReducer,
    achievements: achievementReducer,
  },
  preloadedState: savedState || undefined,
});

store.subscribe(() => {
  localStorage.setItem(
    "habitTracker",
    JSON.stringify(store.getState())
  );
});