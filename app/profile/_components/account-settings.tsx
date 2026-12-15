'use client';

import { startTransition, useId, useState } from 'react';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { deleteCurrentAccount, updateMarketingPreferences } from '@/lib/server/actions';
import { CONTACT_EMAIL } from '@/lib/config/contact';
import { useUserStore } from '@/lib/stores/user-store';
import type { UserData } from '@/lib/schemas';

export function AccountSettings({ user }: { user: UserData }) {
  const id = useId();
  const router = useRouter();
  const [draftConsent, setDraftConsent] = useState<boolean | null>(null);
  const [pending, setPending] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [open, setOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const consent = draftConsent ?? user.marketingConsent;
  const hasChanges = consent !== user.marketingConsent;

  function resetPreferences() {
    setDraftConsent(null); setError(''); setMessage('');
  }

  async function savePreferences() {
    if (!hasChanges || pending || deleting) return;
    setPending(true); setError(''); setMessage('');
    try {
      const updated = await updateMarketingPreferences({ marketingConsent: consent });
      useUserStore.getState().setUser(updated);
      setDraftConsent(null);
      setMessage('העדפות הדיוור נשמרו');
    } catch {
      setError('לא הצלחנו לשמור את העדפת הדיוור. אפשר לנסות שוב.');
    } finally { setPending(false); }
  }

  async function removeAccount() {
    if (!confirmed || deleting) return;
    setDeleting(true); setError(''); setMessage('');
    try {
      await deleteCurrentAccount({ confirm: true });
    } catch {
      setError('לא ניתן לאשר שהמחיקה והסרת הדיוור הושלמו. אפשר לנסות שוב או לפנות אלינו.');
      setDeleting(false);
      return;
    }
    // Account access is already revoked server-side, even if browser sign-out fails.
    useUserStore.getState().clearUser();
    useUserStore.getState().setAuthStatus('unauthenticated');
    try { await signOut({ callbackUrl: '/' }); }
    catch { router.replace('/'); router.refresh(); }
  }

  return <section className="space-y-4 font-hebrew" aria-labelledby={`${id}-heading`}>
    <h2 id={`${id}-heading`} className="text-base font-semibold">העדפות דיוור</h2>
    <p className="text-xs leading-relaxed text-muted-foreground">עדכונים ושיווק מטעם הרב איתן שנרב – שאלות מהחיים. אפשר לבטל את הדיוור במייל וב־SMS יחד ולהמשיך להשתמש בחשבון. מבטיחים לא לחפור.</p>
    <form onSubmit={event => { event.preventDefault(); startTransition(savePreferences); }} aria-labelledby={`${id}-heading`} className="space-y-3">
      <div className="flex items-center gap-3">
        <Checkbox id={`${id}-marketing`} checked={consent} disabled={pending || deleting}
          aria-describedby={`${id}-preferences-hint`}
          onCheckedChange={value => { setDraftConsent(value === true); setError(''); setMessage(''); }} />
        <Label htmlFor={`${id}-marketing`} className="flex min-h-11 items-center text-sm leading-relaxed cursor-pointer">דיוור שיווקי במייל וב־SMS</Label>
      </div>
      <p id={`${id}-preferences-hint`} className="text-xs text-muted-foreground">השינויים יחולו רק לאחר שמירת ההעדפות.</p>
      <div className="flex flex-wrap gap-2">
        <Button type="submit" className="min-h-11" disabled={!hasChanges || pending || deleting}>
          {pending ? 'שומר...' : 'שמירת העדפות'}
        </Button>
        <Button type="button" variant="ghost" className="min-h-11" disabled={!hasChanges || pending || deleting} onClick={resetPreferences}>
          ביטול שינויים
        </Button>
      </div>
      {!open && error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      {(pending || message) && <p role="status" className="text-sm" aria-live="polite">{pending ? 'שומר...' : message}</p>}
    </form>
    <Dialog open={open} onOpenChange={value => {
      if (deleting) return;
      setOpen(value); setConfirmed(false); setError('');
    }}>
      <DialogTrigger asChild>
        <Button variant="outline" className="min-h-11 w-full text-destructive" disabled={pending}>מחיקת החשבון</Button>
      </DialogTrigger>
      <DialogContent dir="rtl" className="sm:max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto" onOpenAutoFocus={event => {
        event.preventDefault(); document.getElementById(`${id}-cancel`)?.focus();
      }}>
        <DialogTitle className="ps-8">מחיקת החשבון</DialogTitle>
        <DialogDescription className="text-xs leading-relaxed">
          הפרופיל יימחק מהמערכת הפעילה, הגישה לחשבון תסתיים והדיוור השיווקי במייל וב־SMS יופסק.
          פניות קודמות, התכתבויות והשתתפויות בפעילויות ובהגרלות לא יימחקו אוטומטית. לפניות בנוגע למידע זה: <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          מחיקה מעותקי גיבוי עשויה להתבצע במועדים נפרדים.
        </DialogDescription>
        <div className="flex items-center gap-3">
          <Checkbox id={`${id}-confirm`} checked={confirmed} disabled={deleting}
            onCheckedChange={value => setConfirmed(value === true)} />
          <Label htmlFor={`${id}-confirm`} className="min-h-11 flex items-center text-sm">אני מאשר/ת את מחיקת החשבון</Label>
        </div>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <div className="flex flex-wrap gap-2">
          <Button id={`${id}-cancel`} variant="outline" disabled={deleting} onClick={() => setOpen(false)}>ביטול</Button>
          <Button variant="destructive" disabled={!confirmed || deleting} onClick={removeAccount}>
            {deleting ? 'מוחק...' : 'מחיקה סופית'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  </section>;
}
