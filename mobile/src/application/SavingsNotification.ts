export interface SavingsNotification {
  notifyGoalCompleted(goalName: string): Promise<void>;
}
