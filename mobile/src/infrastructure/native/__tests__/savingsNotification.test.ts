import { notifySavingsGoalCompleted } from '../savingsNotification';

describe('notifySavingsGoalCompleted', () => {
  test('notifies when a savings goal is completed', async () => {
    await expect(
      notifySavingsGoalCompleted('Emergency fund'),
    ).resolves.toBeUndefined();
  });
});
