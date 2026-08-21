export async function notifySavingsGoalCompleted(
  goalName: string,
): Promise<void> {
  // Native notification implementation
  console.log(`Savings goal completed: ${goalName}`);
}
