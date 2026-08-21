import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { MakeDeposit } from '../../application/MakeDeposit';
import { Money } from '../../domain/Money';
import { SavingsGoal } from '../../domain/SavingsGoal';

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
      const savingsGoal = SavingsGoal.create(
        'Savings',
        Money.create(state.goal),
        Money.create(state.saved),
      );

      const updatedGoal = MakeDeposit.execute(
        savingsGoal,
        Money.create(action.payload),
      );

      state.saved = updatedGoal.saved.amount;
    },
  },
});

export const { addSaving } = savingsSlice.actions;
export default savingsSlice.reducer;
