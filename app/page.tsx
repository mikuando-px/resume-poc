'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Header } from '@/components/layout/Header';

export default function Home() {
  const router = useRouter();
  
  return (
    <>
      <Header />
      <div className="min-h-[calc(100vh-64px)] bg-gray-0 flex items-center justify-center px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-h2 md:text-h1 text-gray-1000 mb-4">履歴書作成システム</h1>
          <p className="text-body-sp md:text-body-pc text-gray-700 mb-8">
            簡単なステップで履歴書を作成できます。<br className="hidden sm:inline" />
            AI面接対応のデザインシステムを使用しています。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => router.push('/resume/start')}
              className="w-full sm:w-auto"
            >
              候補者体験
            </Button>
            <Button 
              size="lg" 
              variant="secondary"
              disabled
              className="opacity-50 w-full sm:w-auto"
            >
              管理者体験
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
