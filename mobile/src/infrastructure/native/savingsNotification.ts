import { notifyGoalCompleted } from '@adrianmvpdev/react-native-savings';

export class NativeSavingsNotification {
  async notifyGoalCompleted(goalName: string) {
    console.log('CALLING NATIVE NOTIFICATION', goalName);

    await notifyGoalCompleted(goalName);

    console.log('NATIVE NOTIFICATION FINISHED');
  }
}
