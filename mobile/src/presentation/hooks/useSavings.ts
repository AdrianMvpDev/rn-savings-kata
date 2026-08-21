import { useDispatch, useSelector } from 'react-redux';

import type { AppDispatch, RootState } from '../../infrastructure/redux/store';

import { addSaving } from '../../infrastructure/redux/savingsThunks';

export function useSavings() {
  const dispatch = useDispatch<AppDispatch>();

  const saved = useSelector((state: RootState) => state.savings.saved);

  function addSavingAmount(amount: number) {
    dispatch(addSaving(amount));
  }

  return {
    saved,
    addSaving: addSavingAmount,
  };
}
