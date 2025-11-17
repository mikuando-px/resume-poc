'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { StepLayout } from '@/components/layout/StepLayout';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Label } from '@/components/ui/Label';
import { Button } from '@/components/ui/Button';
import { saveResumeData, loadResumeData, updateCurrentStep } from '@/lib/localStorage';
import { WorkItem } from '@/lib/types';
import { dummyWork } from '@/lib/dummyFormData';

export default function WorkPage() {
  const router = useRouter();
  const resumeData = loadResumeData().resumeData;
  const [workList, setWorkList] = useState<WorkItem[]>(
    resumeData.work.length > 0 
      ? resumeData.work 
      : dummyWork
  );
  const [showEnd, setShowEnd] = useState<boolean>(
    resumeData.metadata?.showWorkEnd !== undefined ? !resumeData.metadata.showWorkEnd : true
  );
  
  const handleAdd = () => {
    const newItem: WorkItem = {
      id: Date.now().toString(),
      year: new Date().getFullYear(),
      month: 4,
      content: '',
      order: workList.length,
    };
    setWorkList([...workList, newItem]);
  };
  
  const handleRemove = (id: string) => {
    if (workList.length > 1) {
      setWorkList(workList.filter(item => item.id !== id));
    }
  };
  
  const handleChange = (id: string, field: keyof WorkItem, value: string | number) => {
    setWorkList(workList.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };
  
  const handleNext = () => {
    // バリデーションを削除（エラーを出さない）
    saveResumeData({ 
      work: workList,
      metadata: {
        ...resumeData.metadata,
        showWorkEnd: !showEnd,
        creationDate: resumeData.metadata?.creationDate || '',
        showEducationEnd: resumeData.metadata?.showEducationEnd || false,
        showLicenseEnd: resumeData.metadata?.showLicenseEnd || false,
      }
    });
    updateCurrentStep(7);
    router.push('/resume/create/license');
  };
  
  const handleSkip = () => {
    saveResumeData({ 
      work: [],
      metadata: {
        ...resumeData.metadata,
        showWorkEnd: false,
        creationDate: resumeData.metadata?.creationDate || '',
        showEducationEnd: resumeData.metadata?.showEducationEnd || false,
        showLicenseEnd: resumeData.metadata?.showLicenseEnd || false,
      }
    });
    updateCurrentStep(7);
    router.push('/resume/create/license');
  };
  
  return (
    <StepLayout
      currentStep={6}
      title="職歴を入力"
      description="職歴を入力してください（任意）"
      onNext={handleNext}
    >
      <div className="space-y-6">
        <div className="space-y-4">
          {workList.map((item, index) => (
            <div key={item.id} className="border border-gray-200 rounded-lg p-4 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-label text-gray-700">職歴 {index + 1}</span>
                {workList.length > 1 && (
                  <Button
                    type="button"
                    variant="tertiary"
                    size="xs"
                    onClick={() => handleRemove(item.id)}
                  >
                    削除
                  </Button>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>年</Label>
                  <Input
                    type="number"
                    value={item.year}
                    onChange={(e) => handleChange(item.id, 'year', parseInt(e.target.value) || new Date().getFullYear())}
                  />
                </div>
                <div>
                  <Label>月</Label>
                  <Input
                    type="number"
                    min="1"
                    max="12"
                    value={item.month}
                    onChange={(e) => handleChange(item.id, 'month', parseInt(e.target.value) || 1)}
                  />
                </div>
              </div>
              
              <div>
                <Label>職歴を入力</Label>
                <Textarea
                  placeholder="例：株式会社○○ 入社"
                  rows={2}
                  value={item.content}
                  onChange={(e) => handleChange(item.id, 'content', e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center">
          <Button
            type="button"
            variant="secondary"
            onClick={handleAdd}
          >
            + 職歴項目を追加
          </Button>
        </div>
        
        <div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showEnd}
              onChange={(e) => setShowEnd(e.target.checked)}
              className="w-4 h-4 text-purple-800 focus:ring-purple-700 rounded"
            />
            <span className="text-body-sp md:text-body-pc">[以上]を表示する</span>
          </label>
        </div>
        
        <div className="text-center">
          <Button
            type="button"
            variant="tertiary"
            onClick={handleSkip}
          >
            職歴なしで次へ進む
          </Button>
        </div>
      </div>
    </StepLayout>
  );
}

