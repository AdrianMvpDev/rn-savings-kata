import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { MakeDeposit } from '../../application/MakeDeposit';
import { Money } from '../../domain/Money';
import { SavingsGoal } from '../../domain/SavingsGoal';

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
  reducers: {
    addSaving: (state, action: PayloadAction<number>) => {
      const savingsGoal = SavingsGoal.create(
        'Savings',
        Money.create(state.goal),
        Money.create(state.saved),
      );

      const result = MakeDeposit.execute(
        savingsGoal,
        Money.create(action.payload),
      );

      state.saved = result.savingsGoal.saved.amount;
      state.completed = result.completed;
    },
  },
});

export const { addSaving } = savingsSlice.actions;
export default savingsSlice.reducer;
