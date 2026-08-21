import { Money } from '../../../domain/Money';
import { SavingsGoal } from '../../../domain/SavingsGoal';
import { GetGoals } from '../../../application/GetGoals';
import { InMemorySavingsGoalRepository } from '../inMemorySavingsGoalRepository';

describe('GetGoals integration', () => {
  test('gets savings goals from the infrastructure repository', async () => {
    const goals = [
      SavingsGoal.create(
        'Emergency fund',
        Money.create(1000),
        Money.create(200),
      ),
      SavingsGoal.create('Vacation', Money.create(2000), Money.create(500)),
    ];

    const repository = new InMemorySavingsGoalRepository(goals);

    const useCase = new GetGoals(repository);

    const result = await useCase.execute();

    expect(result).toEqual(goals);
  });
});
