import { Money } from '../../domain/Money';
import { SavingsGoal } from '../../domain/SavingsGoal';
import { AddSaving } from '../AddSaving';
import type { SavingsNotification } from '../SavingsNotification';

describe('AddSaving', () => {
  test('adds saving without notifying when goal is not completed', async () => {
    const notification: SavingsNotification = {
      notifyGoalCompleted: jest.fn(),
    };

    const addSaving = new AddSaving(notification);

    const goal = SavingsGoal.create(
      'Emergency fund',
      Money.create(1000),
      Money.create(200),
    );

    const result = await addSaving.execute(goal, Money.create(100));

    expect(result.savingsGoal.saved.amount).toBe(300);
    expect(notification.notifyGoalCompleted).not.toHaveBeenCalled();
  });

  test('notifies when saving completes the goal', async () => {
    const notification: SavingsNotification = {
      notifyGoalCompleted: jest.fn(),
    };

    const addSaving = new AddSaving(notification);

    const goal = SavingsGoal.create(
      'Emergency fund',
      Money.create(1000),
      Money.create(900),
    );

    const result = await addSaving.execute(goal, Money.create(100));

    expect(result.savingsGoal.saved.amount).toBe(1000);

    expect(notification.notifyGoalCompleted).toHaveBeenCalledWith(
      'Emergency fund',
    );
  });
});
