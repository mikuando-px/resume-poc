'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { StepLayout } from '@/components/layout/StepLayout';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Label } from '@/components/ui/Label';
import { Button } from '@/components/ui/Button';
import { preferenceSchema } from '@/lib/validation';
import { saveResumeData, loadResumeData, updateCurrentStep } from '@/lib/localStorage';
import { ResumePreference } from '@/lib/types';
import { preferenceExamples } from '@/lib/masterData';
import { dummyPreference } from '@/lib/dummyFormData';

export default function PreferencePage() {
  const router = useRouter();
  const [showExamples, setShowExamples] = useState(false);
  
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<ResumePreference>({
    resolver: zodResolver(preferenceSchema),
    defaultValues: loadResumeData().resumeData.preference || dummyPreference,
  });
  
  const content = watch('content');
  
  const handleAddExample = (example: string) => {
    setValue('content', example);
    setShowExamples(false);
  };
  
  const onSubmit = (data: ResumePreference) => {
    saveResumeData({ preference: data });
    updateCurrentStep(10);
    router.push('/resume/create/date');
  };
  
  return (
    <StepLayout
      currentStep={9}
      title="本人希望欄を入力"
      description="希望条件などを入力してください"
      onNext={handleSubmit(onSubmit)}
    >
      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>現在の年収（万円）</Label>
            <Input
              type="number"
              placeholder="400"
              {...register('currentSalary', { valueAsNumber: true })}
              error={errors.currentSalary?.message}
            />
            {errors.currentSalary && (
              <p className="text-red-700 text-caption mt-1">{errors.currentSalary.message}</p>
            )}
          </div>
          
          <div>
            <Label>希望年収（万円）</Label>
            <Input
              type="number"
              placeholder="450"
              {...register('desiredSalary', { valueAsNumber: true })}
              error={errors.desiredSalary?.message}
            />
            {errors.desiredSalary && (
              <p className="text-red-700 text-caption mt-1">{errors.desiredSalary.message}</p>
            )}
          </div>
        </div>
        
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
            <div className="space-y-2">
              {preferenceExamples.map((example, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleAddExample(example)}
                  className="w-full text-left px-4 py-2 bg-white hover:bg-purple-100 rounded border border-gray-100 text-body-sp md:text-body-pc"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        )}
        
        <div>
          <Label required>本人希望欄</Label>
          <Textarea
            placeholder="特になし / 貴社の規定に従います"
            rows={5}
            {...register('content')}
            error={errors.content?.message}
          />
          {errors.content && (
            <p className="text-red-700 text-caption mt-1">{errors.content.message}</p>
          )}
          <p className="text-caption text-gray-700 mt-1">
            文字数: {content?.length || 0} / 500
          </p>
        </div>
      </form>
    </StepLayout>
  );
}

