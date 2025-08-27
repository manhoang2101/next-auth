'use client';
import Image from 'next/image';
import { signOut, useSession } from 'next-auth/react';
import { Button, Card, Typography } from 'antd';

export default function DashboardPage() {
  const { data: session, status } = useSession();

  if (status === 'loading') return <div>Đang kiểm tra đăng nhập...</div>;
  if (!session) {
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
    return null;
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <Card style={{ width: 400, textAlign: 'center' }}>
        <Image
          src={session.user?.image || '/file.svg'}
          alt="Avatar"
          width={64}
          height={64}
          style={{ borderRadius: 32 }}
        />
        <Typography.Title level={3} style={{ marginTop: 16 }}>
          Chào mừng, {session.user?.name || session.user?.email}
        </Typography.Title>
        <Typography.Text>Đây là trang dashboard. Bạn đã đăng nhập thành công!</Typography.Text>
        <Button type="primary" danger block style={{ marginTop: 24 }} onClick={() => signOut()}>
          Đăng xuất
        </Button>
      </Card>
    </div>
  );
}
