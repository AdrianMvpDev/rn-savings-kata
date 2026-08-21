import type { SavingsNotification } from '../../application/SavingsNotification';

export class NativeSavingsNotification implements SavingsNotification {
  async notifyGoalCompleted(goalName: string): Promise<void> {
    console.log(`Savings goal completed: ${goalName}`);
  }
}
