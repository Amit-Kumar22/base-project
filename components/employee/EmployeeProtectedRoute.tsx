'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated, getUser } from '@/lib/auth';

export default function EmployeeProtectedRoute({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    const authed = isAuthenticated();
    const user = getUser();
    setIsLoading(false);

    if (!authed) {
      router.replace('/login');
      return;
    }
    if (user?.role !== 'EMPLOYEE') {
      router.replace('/dashboard');
      return;
    }
    setIsAuthed(true);
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-12 h-12 border-4 border-teal-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthed) return null;

  return <>{children}</>;
}
