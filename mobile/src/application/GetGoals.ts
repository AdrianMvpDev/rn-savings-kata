import type { SavingsGoal } from '../domain/SavingsGoal';
import type { SavingsGoalRepository } from '../domain/SavingsGoalRepository';

export class GetGoals {
  constructor(private readonly repository: SavingsGoalRepository) {}

  async execute(): Promise<SavingsGoal[]> {
    return this.repository.getGoals();
  }
}
