import { showConfirmDialog } from '@adrianmvpdev/react-native-savings';

export async function confirmSaving(amount: number): Promise<boolean> {
  return showConfirmDialog({
    title: 'Add saving',
    message: `Do you want to add €${amount} to your savings?`,
  });
}
