'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { StepLayout } from '@/components/layout/StepLayout';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { contactSchema } from '@/lib/validation';
import { saveResumeData, loadResumeData, updateCurrentStep } from '@/lib/localStorage';
import { ResumeContact } from '@/lib/types';

export default function ContactPage() {
  const router = useRouter();
  
  const { register, handleSubmit, formState: { errors } } = useForm<ResumeContact>({
    resolver: zodResolver(contactSchema),
    defaultValues: loadResumeData().resumeData.contact || require('@/lib/dummyFormData').dummyContact,
  });
  
  const onSubmit = (data: ResumeContact) => {
    saveResumeData({ contact: data });
    updateCurrentStep(4);
    router.push('/resume/create/photo');
  };
  
  return (
    <StepLayout
      currentStep={3}
      title="連絡先を入力"
      description="電話番号とメールアドレスを入力してください"
      onNext={handleSubmit(onSubmit)}
    >
      <form className="space-y-6">
        {/* 電話番号 */}
        <div>
          <Label required>電話番号</Label>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <Input
                type="tel"
                placeholder="03"
                maxLength={5}
                {...register('phone1')}
                error={errors.phone1?.message}
              />
              {errors.phone1 && (
                <p className="text-red-700 text-caption mt-1">{errors.phone1.message}</p>
              )}
            </div>
            <div>
              <Input
                type="tel"
                placeholder="1234"
                maxLength={4}
                {...register('phone2')}
                error={errors.phone2?.message}
              />
              {errors.phone2 && (
                <p className="text-red-700 text-caption mt-1">{errors.phone2.message}</p>
              )}
            </div>
            <div>
              <Input
                type="tel"
                placeholder="5678"
                maxLength={4}
                {...register('phone3')}
                error={errors.phone3?.message}
              />
              {errors.phone3 && (
                <p className="text-red-700 text-caption mt-1">{errors.phone3.message}</p>
              )}
            </div>
          </div>
        </div>
        
        {/* Email */}
        <div>
          <Label required>Email</Label>
          <Input
            type="email"
            placeholder="example@email.com"
            {...register('email')}
            error={errors.email?.message}
          />
          {errors.email && (
            <p className="text-red-700 text-caption mt-1">{errors.email.message}</p>
          )}
        </div>
      </form>
    </StepLayout>
  );
}

