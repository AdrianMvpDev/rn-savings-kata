import { MakeDeposit } from './MakeDeposit';
import type { SavingsNotification } from './SavingsNotification';
import type { Money } from '../domain/Money';
import type { SavingsGoal } from '../domain/SavingsGoal';

export class AddSaving {
  constructor(private readonly notification: SavingsNotification) {}

  async execute(savingsGoal: SavingsGoal, amount: Money) {
    const result = MakeDeposit.execute(savingsGoal, amount);

    if (result.completed) {
      await this.notification.notifyGoalCompleted(result.savingsGoal.name);
    }

    return result;
  }
}
