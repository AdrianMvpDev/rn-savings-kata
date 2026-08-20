import ReactNativeSavings from './NativeReactNativeSavings';

export function showConfirmDialog({
  title,
  message,
}: {
  title: string;
  message: string;
}): Promise<boolean> {
  return ReactNativeSavings.showConfirmDialog(title, message);
}
