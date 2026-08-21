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

    expect(result.saved.amount).toBe(350);
    expect(result.target.amount).toBe(1000);
  });

  test('does not mutate the original savings goal', () => {
    const goal = SavingsGoal.create(
      'Emergency fund',
      Money.create(1000),
      Money.create(200),
    );

    const result = MakeDeposit.execute(goal, Money.create(150));

    expect(goal.saved.amount).toBe(200);
    expect(result).not.toBe(goal);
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
});
