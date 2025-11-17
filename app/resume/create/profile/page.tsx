'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { StepLayout } from '@/components/layout/StepLayout';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { profileSchema } from '@/lib/validation';
import { saveResumeData, loadResumeData, updateCurrentStep } from '@/lib/localStorage';
import { ResumeProfile } from '@/lib/types';
import { genderOptions, calculateAge } from '@/lib/masterData';
import { dummyProfile } from '@/lib/dummyFormData';

export default function ProfilePage() {
  const router = useRouter();
  const [age, setAge] = useState<number>(0);
  
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<ResumeProfile>({
    resolver: zodResolver(profileSchema),
    defaultValues: loadResumeData().resumeData.profile || dummyProfile,
  });
  
  const birthYear = watch('birthYear');
  const birthMonth = watch('birthMonth');
  const birthDay = watch('birthDay');
  
  // 年齢の自動計算
  useEffect(() => {
    if (birthYear && birthMonth && birthDay) {
      const calculatedAge = calculateAge(birthYear, birthMonth, birthDay);
      setAge(calculatedAge);
      setValue('age', calculatedAge);
    }
  }, [birthYear, birthMonth, birthDay, setValue]);
  
  const onSubmit = (data: ResumeProfile) => {
    saveResumeData({ profile: data });
    updateCurrentStep(2);
    router.push('/resume/create/address');
  };
  
  return (
    <StepLayout
      currentStep={1}
      title="プロフィールを入力"
      description="氏名記入欄や年号の計算に使用します"
      onNext={handleSubmit(onSubmit)}
    >
      <form className="space-y-6">
        {/* 氏名 */}
        <div>
          <Label required>氏名</Label>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Input
                placeholder="姓"
                {...register('lastName')}
                error={errors.lastName?.message}
              />
              {errors.lastName && (
                <p className="text-red-700 text-caption mt-1">{errors.lastName.message}</p>
              )}
            </div>
            <div>
              <Input
                placeholder="名"
                {...register('firstName')}
                error={errors.firstName?.message}
              />
              {errors.firstName && (
                <p className="text-red-700 text-caption mt-1">{errors.firstName.message}</p>
              )}
            </div>
          </div>
        </div>
        
        {/* ふりがな */}
        <div>
          <Label required>ふりがな</Label>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Input
                placeholder="せい"
                {...register('lastNameKana')}
                error={errors.lastNameKana?.message}
              />
              {errors.lastNameKana && (
                <p className="text-red-700 text-caption mt-1">{errors.lastNameKana.message}</p>
              )}
            </div>
            <div>
              <Input
                placeholder="めい"
                {...register('firstNameKana')}
                error={errors.firstNameKana?.message}
              />
              {errors.firstNameKana && (
                <p className="text-red-700 text-caption mt-1">{errors.firstNameKana.message}</p>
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
        
        {/* 生年月日 */}
        <div>
          <Label required>生年月日</Label>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Input
                type="number"
                placeholder="年"
                {...register('birthYear', { valueAsNumber: true })}
                error={errors.birthYear?.message}
              />
              {errors.birthYear && (
                <p className="text-red-700 text-caption mt-1">{errors.birthYear.message}</p>
              )}
            </div>
            <div>
              <Input
                type="number"
                placeholder="月"
                min="1"
                max="12"
                {...register('birthMonth', { valueAsNumber: true })}
                error={errors.birthMonth?.message}
              />
              {errors.birthMonth && (
                <p className="text-red-700 text-caption mt-1">{errors.birthMonth.message}</p>
              )}
            </div>
            <div>
              <Input
                type="number"
                placeholder="日"
                min="1"
                max="31"
                {...register('birthDay', { valueAsNumber: true })}
                error={errors.birthDay?.message}
              />
              {errors.birthDay && (
                <p className="text-red-700 text-caption mt-1">{errors.birthDay.message}</p>
              )}
            </div>
          </div>
        </div>
        
        {/* 年齢（自動計算） */}
        <div>
          <Label>年齢</Label>
          <Input
            type="number"
            value={age}
            readOnly
            className="bg-gray-100"
          />
          <p className="text-caption text-gray-700 mt-1">※生年月日から自動計算されます</p>
        </div>
        
        {/* 性別 */}
        <div>
          <Label required>性別</Label>
          <div className="space-y-2">
            {genderOptions.map((option) => (
              <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  value={option.value} 
                  {...register('gender')}
                  className="w-4 h-4 text-purple-800 focus:ring-purple-700"
                />
                <span className="text-body-sp md:text-body-pc">{option.label}</span>
              </label>
            ))}
          </div>
          {errors.gender && (
            <p className="text-red-700 text-caption mt-1">{errors.gender.message}</p>
          )}
        </div>
      </form>
    </StepLayout>
  );
}

