import { Money } from './Money';

export class SavingsGoal {
  private constructor(
    public readonly name: string,
    public readonly target: Money,
    public readonly saved: Money,
  ) {}

  static create(name: string, target: Money, saved: Money): SavingsGoal {
    if (saved.amount > target.amount) {
      throw new Error('Saved amount cannot exceed the target');
    }

    return new SavingsGoal(name, target, saved);
  }
}
