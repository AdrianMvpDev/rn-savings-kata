import { configureStore } from '@reduxjs/toolkit';
import savingsReducer from '../../infrastructure/redux/savingsSlice';
import { addSaving } from '../../infrastructure/redux/savingsThunks';
import { showConfirmDialog } from '../../../../library/lib/typescript/src';
import { handleSavingsWebMessage } from '../../infrastructure/webview/savingsWebViewBridge';
jest.mock('@adrianmvpdev/react-native-savings', () => ({
  __esModule: true,
  showConfirmDialog: jest.fn(),
}));
jest.mock('react-native-webview', () => ({
  __esModule: true,
  default: 'WebView',
}));

beforeEach(() => {
  jest.clearAllMocks();
});

function createTestStore() {
  return configureStore({ reducer: { savings: savingsReducer } });
}

test('shows confirmation before adding a saving', async () => {
  const store = createTestStore();

  const mockedShowConfirmDialog = showConfirmDialog as jest.MockedFunction<
    typeof showConfirmDialog
  >;

  mockedShowConfirmDialog.mockResolvedValue(true);

  const handleAddSaving = async (amount: number) => {
    const confirmed = await showConfirmDialog({
      title: 'Add saving',
      message: `Do you want to add €${amount} to your savings?`,
    });

    if (confirmed) {
      await store.dispatch(addSaving(amount));
    }
  };

  await handleSavingsWebMessage(
    JSON.stringify({
      type: 'ADD_SAVING',
      payload: {
        amount: 100,
      },
    }),
    handleAddSaving,
  );

  expect(mockedShowConfirmDialog).toHaveBeenCalledWith({
    title: 'Add saving',
    message: 'Do you want to add €100 to your savings?',
  });

  expect(store.getState().savings.saved).toBe(100);
});
test('does not add the saving when confirmation is rejected', async () => {
  const store = createTestStore();

  const mockedShowConfirmDialog = showConfirmDialog as jest.MockedFunction<
    typeof showConfirmDialog
  >;

  mockedShowConfirmDialog.mockResolvedValue(false);

  const handleAddSaving = async (amount: number) => {
    const confirmed = await showConfirmDialog({
      title: 'Add saving',
      message: `Do you want to add €${amount} to your savings?`,
    });

    if (confirmed) {
      await store.dispatch(addSaving(amount));
    }
  };

  await handleSavingsWebMessage(
    JSON.stringify({
      type: 'ADD_SAVING',
      payload: {
        amount: 100,
      },
    }),
    handleAddSaving,
  );

  expect(mockedShowConfirmDialog).toHaveBeenCalledWith({
    title: 'Add saving',
    message: 'Do you want to add €100 to your savings?',
  });

  expect(store.getState().savings.saved).toBe(0);
});
test('ignores invalid saving amounts', async () => {
  const store = createTestStore();

  const mockedShowConfirmDialog = showConfirmDialog as jest.MockedFunction<
    typeof showConfirmDialog
  >;

  await handleSavingsWebMessage(
    JSON.stringify({
      type: 'ADD_SAVING',
      payload: {
        amount: -100,
      },
    }),
    async (amount: number) => {
      await showConfirmDialog({
        title: 'Add saving',
        message: `Do you want to add €${amount} to your savings?`,
      });
    },
  );

  expect(mockedShowConfirmDialog).not.toHaveBeenCalled();
  expect(store.getState().savings.saved).toBe(0);
});

test('ignores zero saving amounts', async () => {
  const store = createTestStore();

  const mockedShowConfirmDialog = showConfirmDialog as jest.MockedFunction<
    typeof showConfirmDialog
  >;

  await handleSavingsWebMessage(
    JSON.stringify({
      type: 'ADD_SAVING',
      payload: {
        amount: 0,
      },
    }),
    async (amount: number) => {
      await showConfirmDialog({
        title: 'Add saving',
        message: `Do you want to add €${amount} to your savings?`,
      });
    },
  );

  expect(mockedShowConfirmDialog).not.toHaveBeenCalled();
  expect(store.getState().savings.saved).toBe(0);
});

test('ignores invalid JSON messages', async () => {
  const store = createTestStore();

  const mockedShowConfirmDialog = showConfirmDialog as jest.MockedFunction<
    typeof showConfirmDialog
  >;

  await handleSavingsWebMessage('not valid json', async (amount: number) => {
    await showConfirmDialog({
      title: 'Add saving',
      message: `Do you want to add €${amount} to your savings?`,
    });
  });

  expect(mockedShowConfirmDialog).not.toHaveBeenCalled();
  expect(store.getState().savings.saved).toBe(0);
});
