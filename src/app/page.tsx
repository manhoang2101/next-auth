'use client';
import { useSession } from 'next-auth/react';

export default function HomeRedirect() {
  const { data: session, status } = useSession();

  if (status === 'loading') return <div>Đang kiểm tra đăng nhập...</div>;
  if (session) {
    if (typeof window !== 'undefined') {
      window.location.href = '/dashboard';
    }
    return null;
  } else {
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
    return null;
  }
}
