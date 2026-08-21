import { TurboModuleRegistry, type TurboModule } from 'react-native';

export interface Spec extends TurboModule {
  showConfirmDialog(title: string, message: string): Promise<boolean>;

  notifyGoalCompleted(goalName: string): Promise<void>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('ReactNativeSavings');
