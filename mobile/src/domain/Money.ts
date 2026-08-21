export class Money {
  private constructor(public readonly amount: number) {}

  static create(amount: number): Money {
    if (amount < 0) {
      throw new Error('Money amount cannot be negative');
    }

    return new Money(amount);
  }

  add(other: Money): Money {
    return Money.create(this.amount + other.amount);
  }
}
