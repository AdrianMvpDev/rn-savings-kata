import { Money } from '../Money';

export class SavingsGoalCompleted {
  constructor(
    public readonly goalName: string,
    public readonly amount: Money,
  ) {}
}
