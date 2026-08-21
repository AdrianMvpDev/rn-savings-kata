import { AddSaving } from '../../application/AddSaving';
import { NativeSavingsNotification } from '../native/savingsNotification';

const savingsNotification = new NativeSavingsNotification();

export const addSavingUseCase = new AddSaving(savingsNotification);
