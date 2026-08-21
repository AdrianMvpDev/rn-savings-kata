import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { Money } from '../domain/Money';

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
      const currentSaved = Money.create(state.saved);
      const saving = Money.create(action.payload);

      state.saved = currentSaved.add(saving).amount;
    },
  },
});

export const { addSaving } = savingsSlice.actions;
export default savingsSlice.reducer;
