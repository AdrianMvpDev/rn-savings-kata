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

  add(amount: Money): SavingsGoal {
    return SavingsGoal.create(this.name, this.target, this.saved.add(amount));
  }

  get isCompleted(): boolean {
    return this.saved.amount === this.target.amount;
  }
}
