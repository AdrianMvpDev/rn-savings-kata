export type AddSavingMessage = {
  type: 'ADD_SAVING';
  payload: {
    amount: number;
  };
};

export type SavingUpdatedMessage = {
  type: 'SAVING_UPDATED';
  payload: {
    saved: number;
  };
};

export type WebToNativeMessage = AddSavingMessage;

export type NativeToWebMessage = SavingUpdatedMessage;
