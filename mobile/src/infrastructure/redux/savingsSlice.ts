import { createSlice } from '@reduxjs/toolkit';

import { addSaving } from './savingsThunks';

type SavingsState = {
  goal: number;
  saved: number;
  completed: boolean;
};

const initialState: SavingsState = {
  goal: 1000,
  saved: 0,
  completed: false,
};

const savingsSlice = createSlice({
  name: 'savings',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(addSaving.fulfilled, (state, action) => {
      state.saved = action.payload.saved;
      state.completed = action.payload.completed;
    });
  },
});

export default savingsSlice.reducer;
