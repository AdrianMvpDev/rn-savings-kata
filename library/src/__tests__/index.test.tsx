import { describe, expect, it, jest } from '@jest/globals';

jest.mock('../NativeReactNativeSavings', () => ({
  __esModule: true,
  default: {
    showConfirmDialog: jest.fn(),
  },
}));

import { showConfirmDialog } from '../index';

describe('showConfirmDialog', () => {
  it('exports the confirmation dialog API', () => {
    expect(showConfirmDialog).toBeDefined();
    expect(typeof showConfirmDialog).toBe('function');
  });
});
