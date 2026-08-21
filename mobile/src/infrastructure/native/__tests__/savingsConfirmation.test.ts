import { showConfirmDialog } from '../../../../../library/lib/typescript/src';

import { confirmSaving } from '../savingsConfirmation';

jest.mock('@adrianmvpdev/react-native-savings', () => ({
  __esModule: true,
  showConfirmDialog: jest.fn(),
}));

describe('confirmSaving', () => {
  test('asks for confirmation with the saving amount', async () => {
    const mockedShowConfirmDialog = showConfirmDialog as jest.MockedFunction<
      typeof showConfirmDialog
    >;

    mockedShowConfirmDialog.mockResolvedValue(true);

    const result = await confirmSaving(100);

    expect(mockedShowConfirmDialog).toHaveBeenCalledWith({
      title: 'Add saving',
      message: 'Do you want to add €100 to your savings?',
    });

    expect(result).toBe(true);
  });

  test('returns false when confirmation is rejected', async () => {
    const mockedShowConfirmDialog = showConfirmDialog as jest.MockedFunction<
      typeof showConfirmDialog
    >;

    mockedShowConfirmDialog.mockResolvedValue(false);

    const result = await confirmSaving(100);

    expect(result).toBe(false);
  });
});
