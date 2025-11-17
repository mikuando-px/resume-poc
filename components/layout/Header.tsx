'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { getAuthState, logoutUser } from '@/lib/localStorage';
import { Button } from '@/components/ui/Button';

export const Header: React.FC = () => {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    const authState = getAuthState();
    setIsAuthenticated(authState.isAuthenticated);
    setUserEmail(authState.currentUser?.email || '');
  }, []);

  const handleLogout = () => {
    logoutUser();
    setIsAuthenticated(false);
    setUserEmail('');
    router.push('/');
  };

  return (
    <header className="bg-white border-b border-gray-100 shadow-user-view sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo_AI面接.png"
              alt="AI面接"
              width={120}
              height={40}
              className="h-10 w-auto"
            />
          </Link>
          
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <span className="text-body-pc text-gray-700 hidden sm:inline">
                  {userEmail}
                </span>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => router.push('/mypage')}
                >
                  マイページ
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleLogout}
                >
                  ログアウト
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => router.push('/auth/login')}
                >
                  ログイン
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => router.push('/auth/signup')}
                >
                  会員登録
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

