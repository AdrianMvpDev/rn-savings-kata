import type { SavingsGoal } from '../../domain/SavingsGoal';
import type { SavingsGoalRepository } from '../../application/GetGoals';

export class InMemorySavingsGoalRepository implements SavingsGoalRepository {
  constructor(private readonly goals: SavingsGoal[] = []) {}

  async getGoals(): Promise<SavingsGoal[]> {
    return [...this.goals];
  }
}
