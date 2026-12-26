import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [],
  currentUser: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    registerUser: (state, action) => {
      const { username, password } = action.payload;

      const exists = state.users.find(
        (user) => user.username === username
      );

      if (exists) return;

      state.users.push({ username, password });
      state.currentUser = username;
    },

    loginUser: (state, action) => {
      const { username, password } = action.payload;

      const user = state.users.find(
        (user) =>
          user.username === username &&
          user.password === password
      );

      if (user) {
        state.currentUser = username;
      }
    },

    logoutUser: (state) => {
      state.currentUser = null;
    },
  },
});

export const {
  registerUser,
  loginUser,
  logoutUser,
} = authSlice.actions;

export default authSlice.reducer;