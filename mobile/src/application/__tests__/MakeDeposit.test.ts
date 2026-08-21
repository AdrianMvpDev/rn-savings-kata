import { Money } from '../../domain/Money';
import { SavingsGoal } from '../../domain/SavingsGoal';
import { MakeDeposit } from '../MakeDeposit';

describe('MakeDeposit', () => {
  test('adds a deposit to a savings goal', () => {
    const goal = SavingsGoal.create(
      'Emergency fund',
      Money.create(1000),
      Money.create(200),
    );

    const result = MakeDeposit.execute(goal, Money.create(150));

    expect(result.savingsGoal.saved.amount).toBe(350);
    expect(result.savingsGoal.target.amount).toBe(1000);
    expect(result.completed).toBe(false);
  });

  test('does not mutate the original savings goal', () => {
    const goal = SavingsGoal.create(
      'Emergency fund',
      Money.create(1000),
      Money.create(200),
    );

    const result = MakeDeposit.execute(goal, Money.create(150));

    expect(goal.saved.amount).toBe(200);
    expect(result.savingsGoal).not.toBe(goal);
  });

  test('does not allow a deposit that exceeds the goal', () => {
    const goal = SavingsGoal.create(
      'Emergency fund',
      Money.create(1000),
      Money.create(900),
    );

    expect(() => {
      MakeDeposit.execute(goal, Money.create(150));
    }).toThrow();
  });

  test('returns completed when deposit reaches the target', () => {
    const goal = SavingsGoal.create(
      'Emergency fund',
      Money.create(1000),
      Money.create(900),
    );

    const result = MakeDeposit.execute(goal, Money.create(100));

    expect(result.savingsGoal.saved.amount).toBe(1000);
    expect(result.completed).toBe(true);
  });

  test('does not mark completed when goal was already completed', () => {
    const goal = SavingsGoal.create(
      'Emergency fund',
      Money.create(1000),
      Money.create(1000),
    );

    const result = MakeDeposit.execute(goal, Money.create(0));

    expect(result.savingsGoal.saved.amount).toBe(1000);
    expect(result.completed).toBe(false);
  });
});
