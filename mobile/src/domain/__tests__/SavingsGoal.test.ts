import { Money } from '../Money';
import { SavingsGoal } from '../SavingsGoal';

describe('SavingsGoal', () => {
  test('creates a savings goal with name, target and saved amount', () => {
    const goal = SavingsGoal.create(
      'Emergency fund',
      Money.create(1000),
      Money.create(200),
    );

    expect(goal.name).toBe('Emergency fund');
    expect(goal.target.amount).toBe(1000);
    expect(goal.saved.amount).toBe(200);
  });

  test('rejects a saved amount greater than the target', () => {
    expect(() =>
      SavingsGoal.create(
        'Emergency fund',
        Money.create(1000),
        Money.create(1200),
      ),
    ).toThrow();
  });
});
