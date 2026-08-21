import { describe, expect, it, jest } from '@jest/globals';

const mockShowConfirmDialog =
  jest.fn<(title: string, message: string) => Promise<boolean>>();

jest.mock('../NativeReactNativeSavings', () => ({
  __esModule: true,
  default: {
    showConfirmDialog: (...args: [string, string]) =>
      mockShowConfirmDialog(...args),
  },
}));

import { showConfirmDialog } from '../index';

describe('showConfirmDialog', () => {
  it('calls the native module with title and message', async () => {
    mockShowConfirmDialog.mockResolvedValue(true);

    const result = await showConfirmDialog({
      title: 'Add saving',
      message: 'Do you want to add €50?',
    });

    expect(mockShowConfirmDialog).toHaveBeenCalledWith(
      'Add saving',
      'Do you want to add €50?'
    );

    expect(result).toBe(true);
  });

  it('returns the native confirmation result', async () => {
    mockShowConfirmDialog.mockResolvedValue(false);

    const result = await showConfirmDialog({
      title: 'Add saving',
      message: 'Cancel?',
    });

    expect(result).toBe(false);
  });
});
