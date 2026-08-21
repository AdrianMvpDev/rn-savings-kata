import savingsReducer from '../savingsSlice';
import { addSaving } from '../savingsThunks';

describe('savingsSlice', () => {
  test('updates saved amount when saving is fulfilled', () => {
    const initialState = {
      goal: 1000,
      saved: 100,
      completed: false,
    };

    const action = {
      type: addSaving.fulfilled.type,
      payload: {
        saved: 150,
        completed: false,
      },
    };

    const state = savingsReducer(initialState, action);

    expect(state.saved).toBe(150);
    expect(state.completed).toBe(false);
  });

  test('marks goal as completed when saving is fulfilled', () => {
    const initialState = {
      goal: 1000,
      saved: 900,
      completed: false,
    };

    const action = {
      type: addSaving.fulfilled.type,
      payload: {
        saved: 1000,
        completed: true,
      },
    };

    const state = savingsReducer(initialState, action);

    expect(state.saved).toBe(1000);
    expect(state.completed).toBe(true);
  });
});
