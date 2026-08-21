import type {
  AddSavingMessage,
  SavingUpdatedMessage,
} from '../messaging/messages';

function isAddSavingMessage(message: unknown): message is AddSavingMessage {
  if (!message || typeof message !== 'object') {
    return false;
  }

  const candidate = message as Record<string, unknown>;

  if (candidate.type !== 'ADD_SAVING') {
    return false;
  }

  if (!candidate.payload || typeof candidate.payload !== 'object') {
    return false;
  }

  const payload = candidate.payload as Record<string, unknown>;

  return (
    typeof payload.amount === 'number' &&
    Number.isFinite(payload.amount) &&
    payload.amount > 0
  );
}

function parseWebMessage(data: string): AddSavingMessage | null {
  try {
    const message: unknown = JSON.parse(data);

    return isAddSavingMessage(message) ? message : null;
  } catch {
    return null;
  }
}

export async function handleSavingsWebMessage(
  data: string,
  handleAddSaving: (amount: number) => Promise<void>,
): Promise<void> {
  const message = parseWebMessage(data);

  if (!message) {
    return;
  }

  await handleAddSaving(message.payload.amount);
}

export function createSavingUpdatedMessage(saved: number): string {
  const message: SavingUpdatedMessage = {
    type: 'SAVING_UPDATED',
    payload: {
      saved,
    },
  };

  return JSON.stringify(message);
}
