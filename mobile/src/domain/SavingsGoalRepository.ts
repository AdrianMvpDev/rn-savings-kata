import type { SavingsGoal } from './SavingsGoal';

export interface SavingsGoalRepository {
  getGoals(): Promise<SavingsGoal[]>;
}