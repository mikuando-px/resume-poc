'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { StepLayout } from '@/components/layout/StepLayout';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Label } from '@/components/ui/Label';
import { Button } from '@/components/ui/Button';
import { saveResumeData, loadResumeData, updateCurrentStep } from '@/lib/localStorage';
import { EducationItem } from '@/lib/types';
import { generateEducationFromBirthDate } from '@/lib/masterData';
import { dummyEducation } from '@/lib/dummyFormData';

export default function EducationPage() {
  const router = useRouter();
  const resumeData = loadResumeData().resumeData;
  const [educationList, setEducationList] = useState<EducationItem[]>(
    resumeData.education.length > 0 
      ? resumeData.education 
      : dummyEducation
  );
  const [showEnd, setShowEnd] = useState<boolean>(
    resumeData.metadata?.showEducationEnd !== undefined ? !resumeData.metadata.showEducationEnd : true
  );
  
  const handleAdd = () => {
    const newItem: EducationItem = {
      id: Date.now().toString(),
      year: new Date().getFullYear(),
      month: 4,
      content: '',
      order: educationList.length,
    };
    setEducationList([...educationList, newItem]);
  };
  
  const handleRemove = (id: string) => {
    if (educationList.length > 1) {
      setEducationList(educationList.filter(item => item.id !== id));
    }
  };
  
  const handleAutoFill = () => {
    const profile = resumeData.profile;
    if (profile?.birthYear) {
      const autoEducation = generateEducationFromBirthDate(profile.birthYear);
      const newList: EducationItem[] = autoEducation.map((item, index) => ({
        id: `${Date.now()}-${index}`,
        year: item.year,
        month: item.month,
        content: item.content,
        order: index,
      }));
      setEducationList(newList);
    } else {
      alert('プロフィールの生年月日を入力してください');
    }
  };
  
  const handleChange = (id: string, field: keyof EducationItem, value: string | number) => {
    setEducationList(educationList.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };
  
  const handleNext = () => {
    // バリデーションを削除（エラーを出さない）
    saveResumeData({ 
      education: educationList,
      metadata: {
        ...resumeData.metadata,
        showEducationEnd: !showEnd,
        creationDate: resumeData.metadata?.creationDate || '',
        showWorkEnd: resumeData.metadata?.showWorkEnd || false,
        showLicenseEnd: resumeData.metadata?.showLicenseEnd || false,
      }
    });
    updateCurrentStep(6);
    router.push('/resume/create/work');
  };
  
  return (
    <StepLayout
      currentStep={5}
      title="学歴を入力"
      description="学歴を入力してください"
      onNext={handleNext}
    >
      <div className="space-y-6">
        <div className="flex gap-2 justify-end">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={handleAutoFill}
          >
            自動入力
          </Button>
        </div>
        
        <div className="space-y-4">
          {educationList.map((item, index) => (
            <div key={item.id} className="border border-gray-200 rounded-lg p-4 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-label text-gray-700">学歴 {index + 1}</span>
                {educationList.length > 1 && (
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
                <Label>学歴を入力</Label>
                <Textarea
                  placeholder="例：○○大学 ○○学部 入学"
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
            + 学歴項目を追加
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
      </div>
    </StepLayout>
  );
}

