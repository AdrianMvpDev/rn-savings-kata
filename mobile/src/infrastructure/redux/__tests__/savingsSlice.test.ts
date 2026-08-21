import savingsReducer, { addSaving } from '../savingsSlice';

describe('savingsSlice', () => {
  test('adds a saving to the current saved amount', () => {
    const initialState = {
      goal: 1000,
      saved: 100,
      completed: false,
    };

    const state = savingsReducer(initialState, addSaving(50));

    expect(state.saved).toBe(150);
    expect(state.completed).toBe(false);
  });

  test('rejects a negative saving', () => {
    const initialState = {
      goal: 1000,
      saved: 100,
      completed: false,
    };

    expect(() => savingsReducer(initialState, addSaving(-50))).toThrow(
      'Money amount cannot be negative',
    );
  });

  test('allows a zero saving', () => {
    const initialState = {
      goal: 1000,
      saved: 100,
      completed: false,
    };

    const state = savingsReducer(initialState, addSaving(0));

    expect(state.saved).toBe(100);
    expect(state.completed).toBe(false);
  });

  test('marks goal as completed when saving reaches the target', () => {
    const initialState = {
      goal: 1000,
      saved: 900,
      completed: false,
    };

    const state = savingsReducer(initialState, addSaving(100));

    expect(state.saved).toBe(1000);
    expect(state.completed).toBe(true);
  });
});
