import { TurboModuleRegistry, type TurboModule } from 'react-native';

export interface Spec extends TurboModule {
  showConfirmDialog(title: string, message: string): Promise<boolean>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('ReactNativeSavings');
