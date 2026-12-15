import Link from 'next/link';
import { CONTACT_EMAIL } from '@/lib/config/contact';

export function LegalLinks() {
  return <><Link href="/privacy" className="underline underline-offset-2">מדיניות הפרטיות</Link> ו<Link href="/terms" className="underline underline-offset-2">תנאי השימוש</Link></>;
}

export function PrivacyNotice() {
  return <p className="text-xs leading-relaxed text-muted-foreground font-hebrew">
    האתר מופעל באופן פרטי בידי הרב איתן שנרב, בעל השליטה במידע. מסירת הפרטים לבחירתכם ונדרשת לפתיחת חשבון. פרטי Google (שם, אימייל ותמונה) ופרטי ההרשמה ישמשו לניהול החשבון ולדיוור לפי ההעדפות שלכם. לפניות פרטיות: <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, צור קשר או WhatsApp שבפוטר. <LegalLinks />.
  </p>;
}

export function RegistrationNotice() {
  return <p className="rounded-lg border border-border bg-muted/50 p-3 text-xs leading-relaxed text-foreground font-hebrew">
    בלחיצה על ״הרשמה וקבלת עדכונים״ אני מסכים/ה ל<Link href="/terms" className="underline underline-offset-2">תנאי השימוש</Link> ולקבלת עדכונים והודעות שיווקיות מטעם הרב איתן שנרב – שאלות מהחיים, בדוא״ל וב־SMS. מבטיחים לא לחפור. ניתן לבטל את הדיוור במייל וב־SMS יחד בכל עת, בלי למחוק את החשבון.
  </p>;
}
