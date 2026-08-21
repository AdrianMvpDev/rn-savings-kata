import { useDispatch, useSelector } from 'react-redux';

import { addSaving } from '../../infrastructure/redux/savingsSlice';
import type { RootState } from '../../infrastructure/redux/store';

export function useSavings() {
  const dispatch = useDispatch();
  const saved = useSelector((state: RootState) => state.savings.saved);

  function addSavingAmount(amount: number) {
    dispatch(addSaving(amount));
  }

  return {
    saved,
    addSaving: addSavingAmount,
  };
}
