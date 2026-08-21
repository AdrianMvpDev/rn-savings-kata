import { useSavings } from '../useSavings';

describe('useSavings', () => {
  test('exports savings actions and state access', () => {
    expect(useSavings).toBeDefined();
  });
});
