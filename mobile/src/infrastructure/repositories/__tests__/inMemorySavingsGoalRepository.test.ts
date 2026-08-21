import { Money } from '../../../domain/Money';
import { SavingsGoal } from '../../../domain/SavingsGoal';
import { InMemorySavingsGoalRepository } from '../inMemorySavingsGoalRepository';

describe('InMemorySavingsGoalRepository', () => {
  test('returns all savings goals', async () => {
    const goals = [
      SavingsGoal.create(
        'Emergency fund',
        Money.create(1000),
        Money.create(200),
      ),
      SavingsGoal.create('Vacation', Money.create(2000), Money.create(500)),
    ];

    const repository = new InMemorySavingsGoalRepository(goals);

    await expect(repository.getGoals()).resolves.toEqual(goals);
  });
});
