'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Header } from '@/components/layout/Header';
import { loadResumeData, getAuthState, clearResumeData } from '@/lib/localStorage';

export default function CompletePage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  useEffect(() => {
    const authState = getAuthState();
    setIsAuthenticated(authState.isAuthenticated);
  }, []);
  
  const handleSignup = () => {
    router.push('/auth/signup');
  };
  
  const handleMyPage = () => {
    router.push('/mypage');
  };
  
  const handleDownload = () => {
    router.push('/resume/create/preview');
  };
  
  const handleCreateNew = () => {
    clearResumeData();
    router.push('/resume/start');
  };
  
  return (
    <>
      <Header />
      <div className="min-h-[calc(100vh-64px)] bg-gray-0 py-8">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-user-view p-6 md:p-8 text-center">
            <div className="mb-6">
              <div className="w-20 h-20 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-purple-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="text-h2 md:text-h1 text-gray-1000 mb-2">履歴書の作成が完了しました！</h1>
              <p className="text-body-sp md:text-body-pc text-gray-700">
                お疲れ様でした。履歴書が正常に保存されました。
              </p>
            </div>
            
            <div className="space-y-4">
              {isAuthenticated ? (
                <>
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
                    <p className="text-body-sp md:text-body-pc text-gray-1000 mb-2">
                      マイページから履歴書の確認・ダウンロードができます
                    </p>
                  </div>
                  <Button onClick={handleMyPage} size="lg" className="w-full sm:w-auto">
                    マイページへ
                  </Button>
                  <Button onClick={handleDownload} variant="secondary" size="lg" className="w-full sm:w-auto">
                    PDFをダウンロード
                  </Button>
                </>
              ) : (
                <>
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
                    <p className="text-body-sp md:text-body-pc text-gray-1000 mb-2">
                      会員登録すると、履歴書を保存して後から編集できます
                    </p>
                  </div>
                  <Button onClick={handleSignup} size="lg" className="w-full sm:w-auto">
                    会員登録して保存
                  </Button>
                  <Button onClick={handleDownload} variant="secondary" size="lg" className="w-full sm:w-auto">
                    ゲストとしてダウンロード
                  </Button>
                </>
              )}
              
              <div className="pt-4">
                <Button onClick={handleCreateNew} variant="tertiary" className="w-full sm:w-auto">
                  新しい履歴書を作成
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

