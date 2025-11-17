'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { StepLayout } from '@/components/layout/StepLayout';
import { Textarea } from '@/components/ui/Textarea';
import { Label } from '@/components/ui/Label';
import { Button } from '@/components/ui/Button';
import { motivationSchema } from '@/lib/validation';
import { saveResumeData, loadResumeData, updateCurrentStep } from '@/lib/localStorage';
import { ResumeMotivation } from '@/lib/types';
import { motivationExamples } from '@/lib/masterData';
import { dummyMotivation } from '@/lib/dummyFormData';

export default function MotivationPage() {
  const router = useRouter();
  const [showExamples, setShowExamples] = useState(false);
  
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<ResumeMotivation>({
    resolver: zodResolver(motivationSchema),
    defaultValues: loadResumeData().resumeData.motivation || dummyMotivation,
  });
  
  const content = watch('content');
  
  const handleAddExample = (example: string) => {
    setValue('content', example);
    setShowExamples(false);
  };
  
  const handleClear = () => {
    setValue('content', '');
  };
  
  const onSubmit = (data: ResumeMotivation) => {
    saveResumeData({ motivation: data });
    updateCurrentStep(9);
    router.push('/resume/create/preference');
  };
  
  return (
    <StepLayout
      currentStep={8}
      title="志望動機を入力"
      description="志望動機を入力してください"
      onNext={handleSubmit(onSubmit)}
    >
      <form className="space-y-6">
        <div className="flex gap-2 justify-end">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setShowExamples(!showExamples)}
          >
            例文から追加
          </Button>
          {content && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={handleClear}
            >
              削除
            </Button>
          )}
        </div>
        
        {showExamples && (
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <p className="text-label text-gray-700 mb-2">例文を選択してください</p>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {motivationExamples.map((example, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleAddExample(example)}
                  className="w-full text-left px-4 py-2 bg-white hover:bg-purple-100 rounded border border-gray-100 text-body-sp md:text-body-pc"
                >
                  {example.substring(0, 100)}...
                </button>
              ))}
            </div>
          </div>
        )}
        
        <div>
          <Label required>志望動機</Label>
          <Textarea
            placeholder="貴社の〇〇に魅力を感じ、応募いたしました..."
            rows={10}
            {...register('content')}
            error={errors.content?.message}
          />
          {errors.content && (
            <p className="text-red-700 text-caption mt-1">{errors.content.message}</p>
          )}
          <p className="text-caption text-gray-700 mt-1">
            文字数: {content?.length || 0} / 1000
          </p>
        </div>
      </form>
    </StepLayout>
  );
}

