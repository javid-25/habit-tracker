import { createSlice, nanoid } from "@reduxjs/toolkit";

const habitSlice = createSlice({
  name: "habits",

  initialState: {
    items: [],
  },

  reducers: {
    addHabit: (state, action) => {
      state.items.push({
        id: nanoid(),
        userId: action.payload.userId,
        name: action.payload.name,
        color: action.payload.color,
        createdAt: new Date().toISOString(),
      });
    },

    editHabit: (state, action) => {
      const { id, name, color } = action.payload;

      const habit = state.items.find(
        (habit) => habit.id === id
      );

      if (habit) {
        habit.name = name;
        habit.color = color;
      }
    },

    deleteHabit: (state, action) => {
      state.items = state.items.filter(
        (habit) => habit.id !== action.payload
      );
    },
  },
});

export const {
  addHabit,
  editHabit,
  deleteHabit,
} = habitSlice.actions;

export default habitSlice.reducer;