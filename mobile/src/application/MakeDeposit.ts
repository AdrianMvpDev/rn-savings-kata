import type { Money } from '../domain/Money';
import type { SavingsGoal } from '../domain/SavingsGoal';

export type MakeDepositResult = {
  savingsGoal: SavingsGoal;
  completed: boolean;
};

export class MakeDeposit {
  static execute(savingsGoal: SavingsGoal, amount: Money): MakeDepositResult {
    const updatedGoal = savingsGoal.add(amount);

    return {
      savingsGoal: updatedGoal,
      completed: !savingsGoal.isCompleted && updatedGoal.isCompleted,
    };
  }
}
