import { NativeSavingsNotification } from '../savingsNotification';

describe('NativeSavingsNotification', () => {
  test('notifies when a savings goal is completed', async () => {
    const notification = new NativeSavingsNotification();

    await expect(
      notification.notifyGoalCompleted('Emergency fund'),
    ).resolves.toBeUndefined();
  });
});
