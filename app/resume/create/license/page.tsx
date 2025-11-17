'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { StepLayout } from '@/components/layout/StepLayout';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Label } from '@/components/ui/Label';
import { Button } from '@/components/ui/Button';
import { saveResumeData, loadResumeData, updateCurrentStep } from '@/lib/localStorage';
import { LicenseItem } from '@/lib/types';
import { licenseExamples } from '@/lib/masterData';
import { dummyLicenses } from '@/lib/dummyFormData';

export default function LicensePage() {
  const router = useRouter();
  const resumeData = loadResumeData().resumeData;
  const [licenseList, setLicenseList] = useState<LicenseItem[]>(
    resumeData.licenses.length > 0 
      ? resumeData.licenses 
      : dummyLicenses
  );
  const [showEnd, setShowEnd] = useState<boolean>(
    resumeData.metadata?.showLicenseEnd !== undefined ? !resumeData.metadata.showLicenseEnd : true
  );
  const [showExamples, setShowExamples] = useState(false);
  
  const handleAdd = () => {
    const newItem: LicenseItem = {
      id: Date.now().toString(),
      year: new Date().getFullYear(),
      month: 4,
      name: '',
      order: licenseList.length,
    };
    setLicenseList([...licenseList, newItem]);
  };
  
  const handleRemove = (id: string) => {
    if (licenseList.length > 1) {
      setLicenseList(licenseList.filter(item => item.id !== id));
    }
  };
  
  const handleChange = (id: string, field: keyof LicenseItem, value: string | number) => {
    setLicenseList(licenseList.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };
  
  const handleAddFromExample = (example: string) => {
    const newItem: LicenseItem = {
      id: Date.now().toString(),
      year: new Date().getFullYear(),
      month: 4,
      name: example,
      order: licenseList.length,
    };
    setLicenseList([...licenseList, newItem]);
    setShowExamples(false);
  };
  
  const handleNext = () => {
    // バリデーションを削除（エラーを出さない）
    saveResumeData({ 
      licenses: licenseList,
      metadata: {
        ...resumeData.metadata,
        showLicenseEnd: !showEnd,
        creationDate: resumeData.metadata?.creationDate || '',
        showEducationEnd: resumeData.metadata?.showEducationEnd || false,
        showWorkEnd: resumeData.metadata?.showWorkEnd || false,
      }
    });
    updateCurrentStep(8);
    router.push('/resume/create/motivation');
  };
  
  const handleSkip = () => {
    saveResumeData({ 
      licenses: [],
      metadata: {
        ...resumeData.metadata,
        showLicenseEnd: false,
        creationDate: resumeData.metadata?.creationDate || '',
        showEducationEnd: resumeData.metadata?.showEducationEnd || false,
        showWorkEnd: resumeData.metadata?.showWorkEnd || false,
      }
    });
    updateCurrentStep(8);
    router.push('/resume/create/motivation');
  };
  
  return (
    <StepLayout
      currentStep={7}
      title="資格・免許を入力"
      description="取得した資格・免許を入力してください（任意）"
      onNext={handleNext}
    >
      <div className="space-y-6">
        <div className="flex gap-2 justify-end">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setShowExamples(!showExamples)}
          >
            例文から追加
          </Button>
        </div>
        
        {showExamples && (
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <p className="text-label text-gray-700 mb-2">例文を選択してください</p>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {licenseExamples.map((example, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleAddFromExample(example)}
                  className="w-full text-left px-4 py-2 bg-white hover:bg-purple-100 rounded border border-gray-100 text-body-sp md:text-body-pc"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        )}
        
        <div className="space-y-4">
          {licenseList.map((item, index) => (
            <div key={item.id} className="border border-gray-200 rounded-lg p-4 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-label text-gray-700">資格・免許 {index + 1}</span>
                {licenseList.length > 1 && (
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
                  <Label>取得年</Label>
                  <Input
                    type="number"
                    value={item.year}
                    onChange={(e) => handleChange(item.id, 'year', parseInt(e.target.value) || new Date().getFullYear())}
                  />
                </div>
                <div>
                  <Label>取得月</Label>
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
                <Label>資格・免許を入力</Label>
                <Textarea
                  placeholder="例：普通自動車第一種運転免許"
                  rows={2}
                  value={item.name}
                  onChange={(e) => handleChange(item.id, 'name', e.target.value)}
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
            + 資格・免許項目を追加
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
            資格・免許なしで次へ進む
          </Button>
        </div>
      </div>
    </StepLayout>
  );
}

