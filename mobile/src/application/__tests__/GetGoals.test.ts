import { Money } from '../../domain/Money';
import { SavingsGoal } from '../../domain/SavingsGoal';
import { GetGoals } from '../GetGoals';

describe('GetGoals', () => {
  test('returns all savings goals from the repository', async () => {
    const goals = [
      SavingsGoal.create(
        'Emergency fund',
        Money.create(1000),
        Money.create(200),
      ),
      SavingsGoal.create('Vacation', Money.create(2000), Money.create(500)),
    ];

    const repository = {
      getGoals: jest.fn().mockResolvedValue(goals),
    };

    const useCase = new GetGoals(repository);

    const result = await useCase.execute();

    expect(result).toEqual(goals);
    expect(repository.getGoals).toHaveBeenCalledTimes(1);
  });
});
