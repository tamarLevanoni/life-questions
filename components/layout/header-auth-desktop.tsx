'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import { LogOut, User } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import styles from './brand-shell.module.css';

export function HeaderAuthDesktop() {
  const { data: session, status } = useSession();
  const { openLoginModal } = useAuth();
  const router = useRouter();

  if (status === 'loading') return <span className={styles.authSkeleton} aria-hidden="true" />;

  const user = session?.user;
  if (status !== 'authenticated' || !user?.isRegistrationComplete) {
    return (
      <Button type="button" onClick={openLoginModal} className={styles.loginButton}>
        התחברות
      </Button>
    );
  }

  const displayName = [user.firstName, user.lastName].filter(Boolean).join(' ');

  return (
    <DropdownMenu dir="rtl">
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="ghost" size="icon" className={styles.menuButton} aria-label="תפריט משתמש">
          <Avatar className="size-9">
            <AvatarImage src={user.image || undefined} alt="" />
            <AvatarFallback className="bg-white text-slate-900">{displayName[0]?.toUpperCase() || 'U'}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <div className="px-3 py-2">
          <p className="wrap-anywhere text-sm font-medium">{displayName}</p>
          <p className="wrap-anywhere text-start text-xs text-muted-foreground" dir="ltr">{user.email}</p>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild className="min-h-11 cursor-pointer focus:bg-muted focus:text-foreground">
          <Link href="/profile">
            <User aria-hidden="true" />
            אזור אישי
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={() => signOut({ redirect: false }).then(() => router.push('/'))}
          variant="destructive"
          className="min-h-11 cursor-pointer"
        >
          <LogOut aria-hidden="true" />
          התנתקות
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
