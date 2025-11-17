'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { StepLayout } from '@/components/layout/StepLayout';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Button } from '@/components/ui/Button';
import { saveResumeData, loadResumeData, updateCurrentStep } from '@/lib/localStorage';

export default function DatePage() {
  const router = useRouter();
  const existingDate = loadResumeData().resumeData.metadata?.creationDate;
  const [creationDate, setCreationDate] = useState<string>(
    existingDate || new Date().toISOString().split('T')[0]
  );
  
  const handleToday = () => {
    const today = new Date().toISOString().split('T')[0];
    setCreationDate(today);
  };
  
  const handleTomorrow = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setCreationDate(tomorrow.toISOString().split('T')[0]);
  };
  
  const handleNext = () => {
    // バリデーションを削除（エラーを出さない）
    const resumeData = loadResumeData().resumeData;
    saveResumeData({ 
      metadata: {
        creationDate,
        showEducationEnd: resumeData.metadata?.showEducationEnd || false,
        showWorkEnd: resumeData.metadata?.showWorkEnd || false,
        showLicenseEnd: resumeData.metadata?.showLicenseEnd || false,
      }
    });
    updateCurrentStep(11);
    router.push('/resume/create/confirm');
  };
  
  return (
    <StepLayout
      currentStep={10}
      title="作成日を入力"
      description="履歴書の作成日を選択してください"
      onNext={handleNext}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            type="button"
            variant="secondary"
            onClick={handleToday}
            className="w-full sm:w-auto"
          >
            今日の日付を入力
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={handleTomorrow}
            className="w-full sm:w-auto"
          >
            明日の日付を入力
          </Button>
        </div>
        
        <div>
          <Label required>作成日を選択</Label>
          <Input
            type="date"
            value={creationDate}
            onChange={(e) => setCreationDate(e.target.value)}
          />
          <p className="text-caption text-gray-700 mt-1">
            選択された日付: {creationDate ? new Date(creationDate).toLocaleDateString('ja-JP', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            }) : '未選択'}
          </p>
        </div>
      </div>
    </StepLayout>
  );
}

