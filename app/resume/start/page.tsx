'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Header } from '@/components/layout/Header';
import { loadResumeData, clearResumeData } from '@/lib/localStorage';

export default function ResumeStart() {
  const router = useRouter();
  const [hasExistingData, setHasExistingData] = useState(false);
  
  useEffect(() => {
    const data = loadResumeData();
    setHasExistingData(!!data.resumeData.profile);
  }, []);
  
  const handleStart = () => {
    router.push('/resume/create/profile');
  };
  
  const handleStartNew = () => {
    clearResumeData();
    router.push('/resume/create/profile');
  };
  
  return (
    <>
      <Header />
      <div className="min-h-[calc(100vh-64px)] bg-gray-0 flex items-center justify-center px-4 py-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-h2 md:text-h1 text-gray-1000 mb-3">履歴書を作成</h1>
          <p className="text-body-sp md:text-body-pc text-gray-700 mb-8">
            質問に答えるだけで、履歴書を作成します。
          </p>
          
          <div className="mb-8 flex justify-center">
            <Image
              src="/Virtual Human.png"
              alt="バーチャルヒューマン"
              width={400}
              height={400}
              className="max-w-full h-auto"
              priority
            />
          </div>
          
          {hasExistingData ? (
            <div className="space-y-4">
              <p className="text-body-sp md:text-body-pc text-gray-700 mb-4">
                保存されたデータが見つかりました。<br />
                続きから始めますか？
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="secondary" onClick={handleStartNew} size="lg" className="w-full sm:w-auto min-w-[200px]">
                  最初から作成
                </Button>
                <Button onClick={handleStart} size="lg" className="w-full sm:w-auto min-w-[200px]">
                  続きから始める
                </Button>
              </div>
            </div>
          ) : (
            <Button size="lg" onClick={handleStart} className="w-full sm:w-auto min-w-[280px] h-14">
              入力をはじめる
            </Button>
          )}
        </div>
      </div>
    </>
  );
}

