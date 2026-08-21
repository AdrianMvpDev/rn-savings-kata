import type { SavingsGoal } from '../domain/SavingsGoal';

export type SavingsGoalRepository = {
  getGoals(): Promise<SavingsGoal[]>;
};

export class GetGoals {
  static execute(repository: SavingsGoalRepository): Promise<SavingsGoal[]> {
    return repository.getGoals();
  }
}
