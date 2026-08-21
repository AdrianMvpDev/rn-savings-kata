import { Money } from '../Money';
import { Progress } from '../Progress';

describe('Progress', () => {
  test('calculates progress percentage', () => {
    const progress = Progress.create(Money.create(250), Money.create(1000));

    expect(progress.percentage).toBe(25);
  });

  test('returns 100 when saved amount reaches the target', () => {
    const progress = Progress.create(Money.create(1000), Money.create(1000));

    expect(progress.percentage).toBe(100);
  });

  test('returns 0 when nothing has been saved', () => {
    const progress = Progress.create(Money.create(0), Money.create(1000));

    expect(progress.percentage).toBe(0);
  });

  test('does not exceed 100 percent', () => {
    const progress = Progress.create(Money.create(1500), Money.create(1000));

    expect(progress.percentage).toBe(100);
  });
});
