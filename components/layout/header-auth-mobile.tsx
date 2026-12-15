'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import { LogOut, User } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import styles from './brand-shell.module.css';

export function HeaderAuthMobile({ onClose }: { onClose: () => void }) {
  const { data: session, status } = useSession();
  const { openLoginModal } = useAuth();
  const router = useRouter();

  if (status === 'loading') return <span className={styles.authSkeleton} aria-hidden="true" />;

  const user = session?.user;
  if (status !== 'authenticated' || !user?.isRegistrationComplete) {
    return (
      <Button
        type="button"
        onClick={() => {
          onClose();
          openLoginModal();
        }}
        className={styles.loginButton}
      >
        התחברות
      </Button>
    );
  }

  const displayName = [user.firstName, user.lastName].filter(Boolean).join(' ');

  return (
    <div>
      <div className="flex items-center gap-3 px-3 py-2">
        <Avatar className="size-8">
          <AvatarImage src={user.image || undefined} alt="" />
          <AvatarFallback className="bg-white text-slate-900">{displayName[0]?.toUpperCase() || 'U'}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 wrap-anywhere">
          <p className="text-sm font-medium">{displayName}</p>
          <p className="text-start text-xs" dir="ltr">{user.email}</p>
        </div>
      </div>
      <div className={styles.mobileNav}>
        <Link href="/profile" onNavigate={onClose}>
          <User className="size-4" aria-hidden="true" />
          אזור אישי
        </Link>
        <Button
          type="button"
          variant="ghost"
          className={styles.signOutButton}
          onClick={() => {
            onClose();
            signOut({ redirect: false }).then(() => router.push('/'));
          }}
        >
          <LogOut aria-hidden="true" />
          התנתקות
        </Button>
      </div>
    </div>
  );
}
