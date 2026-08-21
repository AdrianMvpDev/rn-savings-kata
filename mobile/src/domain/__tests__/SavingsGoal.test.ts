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

  test('is completed when saved amount reaches target amount', () => {
    const goal = SavingsGoal.create(
      'Emergency fund',
      Money.create(1000),
      Money.create(1000),
    );

    expect(goal.isCompleted).toBe(true);
  });

  test('is not completed when saved amount is below target amount', () => {
    const goal = SavingsGoal.create(
      'Emergency fund',
      Money.create(1000),
      Money.create(500),
    );

    expect(goal.isCompleted).toBe(false);
  });
});
