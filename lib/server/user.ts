import 'server-only';
import { serverClient } from './client';
import {
  userDataSchema, marketingPreferencesSchema, deleteAccountSchema, deletionResultSchema,
  updateUserSchema,
  registerUserSchema,
  type UserData,
} from '@/lib/schemas';
import { BackendError, SchemaError } from './errors';
import { requireGoogleSession, requireRegisteredUser } from './session';

export async function updateCurrentUser(partial: unknown): Promise<UserData> {
  const user = await requireRegisteredUser();
  const validated = updateUserSchema.safeParse(partial);
  if (!validated.success) throw new BackendError(400, 'פרטי פרופיל לא תקינים');
  const data = await serverClient.patch(`/api/users/profile/${encodeURIComponent(user.id)}`, validated.data);
  const parsed = userDataSchema.safeParse(data);
  if (!parsed.success || parsed.data.id !== user.id || parsed.data.googleId !== user.googleId ||
    parsed.data.email !== user.email) throw new SchemaError();
  return parsed.data;
}

export async function updateMarketingPreferences(body: unknown): Promise<UserData> {
  const user = await requireRegisteredUser();
  const input = marketingPreferencesSchema.safeParse(body);
  if (!input.success) throw new BackendError(400, 'העדפות דיוור לא תקינות');
  const data = await serverClient.patch(`/api/users/preferences/${encodeURIComponent(user.id)}`, input.data);
  const result = userDataSchema.safeParse(data);
  if (!result.success || result.data.id !== user.id || result.data.googleId !== user.googleId || result.data.email !== user.email) throw new SchemaError();
  if (result.data.marketingConsent !== input.data.marketingConsent) throw new SchemaError();
  return result.data;
}

export async function deleteCurrentAccount(body: unknown) {
  const user = await requireRegisteredUser();
  if (!deleteAccountSchema.safeParse(body).success) throw new BackendError(400, 'נדרש אישור מפורש למחיקה');
  const data = await serverClient.delete(`/api/users/${encodeURIComponent(user.id)}`, { confirm: true });
  const result = deletionResultSchema.safeParse(data);
  if (!result.success) throw new SchemaError();
  return result.data;
}

export async function registerUser(body: unknown): Promise<UserData> {
  const sessionUser = await requireGoogleSession();
  const validated = registerUserSchema.safeParse(body);
  if (!validated.success) throw new BackendError(400, 'פרטי הרשמה לא תקינים');
  if (validated.data.googleId !== sessionUser.googleId || validated.data.email !== sessionUser.email) {
    throw new BackendError(403, 'Forbidden');
  }
  const data = await serverClient.post('/api/users', validated.data);
  const parsed = userDataSchema.safeParse(data);
  if (!parsed.success || parsed.data.googleId !== sessionUser.googleId ||
    parsed.data.email !== sessionUser.email) throw new SchemaError();
  return parsed.data;
}
