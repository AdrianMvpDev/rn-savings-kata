import { createAsyncThunk } from '@reduxjs/toolkit';

import { addSavingUseCase } from '../container/savings';

import { Money } from '../../domain/Money';
import { SavingsGoal } from '../../domain/SavingsGoal';

type SavingsRootState = {
  savings: {
    goal: number;
    saved: number;
  };
};

type AddSavingResult = {
  saved: number;
  completed: boolean;
};

export const addSaving = createAsyncThunk<
  AddSavingResult,
  number,
  { state: SavingsRootState }
>('savings/addSaving', async (amount, { getState }) => {
  const state = getState();

  const savingsGoal = SavingsGoal.create(
    'Savings',
    Money.create(state.savings.goal),
    Money.create(state.savings.saved),
  );

  const result = await addSavingUseCase.execute(
    savingsGoal,
    Money.create(amount),
  );

  return {
    saved: result.savingsGoal.saved.amount,
    completed: result.completed,
  };
});
