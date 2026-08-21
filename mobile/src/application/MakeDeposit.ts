import type { Money } from '../domain/Money';
import type { SavingsGoal } from '../domain/SavingsGoal';

export class MakeDeposit {
  static execute(savingsGoal: SavingsGoal, amount: Money): SavingsGoal {
    return savingsGoal.add(amount);
  }
}
