import {
  createSavingUpdatedMessage,
  handleSavingsWebMessage,
} from '../savingsWebViewBridge';

describe('savingsWebViewBridge', () => {
  test('handles a valid ADD_SAVING message', async () => {
    const handleAddSaving = jest.fn().mockResolvedValue(undefined);

    await handleSavingsWebMessage(
      JSON.stringify({
        type: 'ADD_SAVING',
        payload: {
          amount: 100,
        },
      }),
      handleAddSaving,
    );

    expect(handleAddSaving).toHaveBeenCalledWith(100);
  });

  test('ignores invalid saving amounts', async () => {
    const handleAddSaving = jest.fn().mockResolvedValue(undefined);

    await handleSavingsWebMessage(
      JSON.stringify({
        type: 'ADD_SAVING',
        payload: {
          amount: -100,
        },
      }),
      handleAddSaving,
    );

    expect(handleAddSaving).not.toHaveBeenCalled();
  });

  test('ignores invalid JSON', async () => {
    const handleAddSaving = jest.fn().mockResolvedValue(undefined);

    await handleSavingsWebMessage('not valid json', handleAddSaving);

    expect(handleAddSaving).not.toHaveBeenCalled();
  });

  test('creates a SAVING_UPDATED message', () => {
    expect(createSavingUpdatedMessage(350)).toBe(
      JSON.stringify({
        type: 'SAVING_UPDATED',
        payload: {
          saved: 350,
        },
      }),
    );
  });
});
