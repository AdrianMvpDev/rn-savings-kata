module.exports = {
  preset: '@react-native/jest-preset',

  transformIgnorePatterns: [
    'node_modules/(?!((@react-native|react-native|react-redux|@reduxjs|immer|react-native-webview|@adrianmvpdev/react-native-savings)/))',
  ],
};
