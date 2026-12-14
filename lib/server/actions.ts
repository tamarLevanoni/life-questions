// Server Actions — גשר בין קוד לקוח (Zustand stores) לפונקציות שרת.
// קבצי lib/server/* מסומנים server-only ולכן אינם נגישים ישירות מהלקוח;
// קובץ זה חושף אותם כ-RPC דרך גבול 'use server'.
'use server';
import {
  registerUser as _registerUser,
  updateCurrentUser as _updateCurrentUser,
  updateMarketingPreferences as _updateMarketingPreferences,
  deleteCurrentAccount as _deleteCurrentAccount,
} from './user';
import { submitContact as _submitContact } from './contact';
import type { UpdateUserBody, RegisterUserBody, ContactFormData } from '@/lib/schemas';

export async function registerUser(body: RegisterUserBody) {
  return _registerUser(body);
}

export async function updateCurrentUser(partial: UpdateUserBody) {
  return _updateCurrentUser(partial);
}

export async function updateMarketingPreferences(body: unknown) {
  return _updateMarketingPreferences(body);
}

export async function deleteCurrentAccount(body: unknown) {
  return _deleteCurrentAccount(body);
}

export async function submitContact(body: ContactFormData) {
  return _submitContact(body);
}
