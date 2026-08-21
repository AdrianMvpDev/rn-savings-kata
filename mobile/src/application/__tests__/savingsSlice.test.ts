import savingsReducer, { addSaving } from '../savingsSlice';

describe('savingsSlice', () => {
  test('adds a saving to the current saved amount', () => {
    const initialState = {
      goal: 1000,
      saved: 100,
    };

    const state = savingsReducer(initialState, addSaving(50));

    expect(state.saved).toBe(150);
  });

  test('rejects a negative saving', () => {
    const initialState = {
      goal: 1000,
      saved: 100,
    };

    expect(() => savingsReducer(initialState, addSaving(-50))).toThrow(
      'Money amount cannot be negative',
    );
  });

  test('allows a zero saving', () => {
    const initialState = {
      goal: 1000,
      saved: 100,
    };

    const state = savingsReducer(initialState, addSaving(0));

    expect(state.saved).toBe(100);
  });
});
