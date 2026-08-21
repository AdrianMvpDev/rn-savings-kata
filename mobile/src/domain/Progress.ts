import { Money } from './Money';

export class Progress {
  private constructor(public readonly percentage: number) {}

  static create(saved: Money, target: Money): Progress {
    if (target.amount <= 0) {
      throw new Error('Progress target must be greater than zero');
    }

    const percentage = Math.min(100, (saved.amount / target.amount) * 100);

    return new Progress(percentage);
  }
}
