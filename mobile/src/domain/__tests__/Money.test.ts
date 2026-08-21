import { Money } from '../Money';

describe('Money', () => {
  test('creates money with a valid positive amount', () => {
    const money = Money.create(100);

    expect(money.amount).toBe(100);
  });

  test('rejects negative amounts', () => {
    expect(() => Money.create(-100)).toThrow();
  });

  test('creates money with zero amount', () => {
    const money = Money.create(0);

    expect(money.amount).toBe(0);
  });

  test('adds two money values', () => {
    const first = Money.create(100);
    const second = Money.create(50);

    const result = first.add(second);

    expect(result.amount).toBe(150);
  });

  test('does not mutate the original money when adding', () => {
    const first = Money.create(100);
    const second = Money.create(50);

    const result = first.add(second);

    expect(first.amount).toBe(100);
    expect(second.amount).toBe(50);
    expect(result.amount).toBe(150);
  });
});
