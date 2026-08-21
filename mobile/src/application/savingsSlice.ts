import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type SavingsState = {
  goal: number;
  saved: number;
};

const initialState: SavingsState = {
  goal: 1000,
  saved: 0,
};

const savingsSlice = createSlice({
  name: 'savings',
  initialState,
  reducers: {
    addSaving: (state, action: PayloadAction<number>) => {
      state.saved += action.payload;
    },
  },
});

export const { addSaving } = savingsSlice.actions;
export default savingsSlice.reducer;
