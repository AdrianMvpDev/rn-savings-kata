import { Button, StyleSheet, Text, View } from 'react-native';

import { showConfirmDialog } from '@adrianmvpdev/react-native-savings';

export default function App() {
  const handleConfirm = async () => {
    const confirmed = await showConfirmDialog({
      title: 'Savings',
      message: 'Do you want to confirm this action?',
    });

    console.log('Dialog result:', confirmed);
  };

  return (
    <View style={styles.container}>
      <Text>React Native Savings Library</Text>

      <Button title="Show confirmation dialog" onPress={handleConfirm} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
});
