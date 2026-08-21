/**
 * @format
 */

import ReactTestRenderer from 'react-test-renderer';

jest.mock('react-native-webview', () => {
  const React = require('react');
  const { View } = require('react-native');

  return {
    __esModule: true,
    default: React.forwardRef((props: any, ref: any) =>
      React.createElement(View, {
        ...props,
        ref,
      }),
    ),
  };
});

jest.mock('@adrianmvpdev/react-native-savings', () => ({
  showConfirmDialog: jest.fn().mockResolvedValue(true),
}));

import App from '../App';

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});
