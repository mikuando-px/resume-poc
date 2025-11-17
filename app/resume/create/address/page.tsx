'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { StepLayout } from '@/components/layout/StepLayout';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Label } from '@/components/ui/Label';
import { Button } from '@/components/ui/Button';
import { addressSchema } from '@/lib/validation';
import { saveResumeData, loadResumeData, updateCurrentStep } from '@/lib/localStorage';
import { ResumeAddress } from '@/lib/types';
import { getAddressByPostalCode } from '@/lib/masterData';
import { dummyAddress } from '@/lib/dummyFormData';

export default function AddressPage() {
  const router = useRouter();
  
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<ResumeAddress>({
    resolver: zodResolver(addressSchema),
    defaultValues: loadResumeData().resumeData.address || dummyAddress,
  });
  
  const postalCode = watch('postalCode');
  
  // 郵便番号から住所を自動入力
  const handlePostalCodeLookup = () => {
    if (postalCode && postalCode.length === 7) {
      const address = getAddressByPostalCode(postalCode);
      if (address) {
        setValue('address', address);
      }
    }
  };
  
  const onSubmit = (data: ResumeAddress) => {
    saveResumeData({ address: data });
    updateCurrentStep(3);
    router.push('/resume/create/contact');
  };
  
  return (
    <StepLayout
      currentStep={2}
      title="住所を入力"
      description="現住所を入力してください"
      onNext={handleSubmit(onSubmit)}
    >
      <form className="space-y-6">
        {/* 郵便番号 */}
        <div>
          <Label required>郵便番号（ハイフンなし）</Label>
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="1234567"
              maxLength={7}
              {...register('postalCode')}
              error={errors.postalCode?.message}
              className="flex-1"
            />
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={handlePostalCodeLookup}
            >
              住所検索
            </Button>
          </div>
          {errors.postalCode && (
            <p className="text-red-700 text-caption mt-1">{errors.postalCode.message}</p>
          )}
        </div>
        
        {/* 都道府県・市区町村・番地 */}
        <div>
          <Label required>都道府県・市区町村・番地</Label>
          <Input
            type="text"
            placeholder="東京都渋谷区〇〇1-2-3"
            {...register('address')}
            error={errors.address?.message}
          />
          {errors.address && (
            <p className="text-red-700 text-caption mt-1">{errors.address.message}</p>
          )}
        </div>
        
        {/* マンション・建物名等 */}
        <div>
          <Label>マンション・建物名等</Label>
          <Input
            type="text"
            placeholder="〇〇マンション 101号室"
            {...register('building')}
            error={errors.building?.message}
          />
          {errors.building && (
            <p className="text-red-700 text-caption mt-1">{errors.building.message}</p>
          )}
        </div>
        
        {/* 住所ふりがな */}
        <div>
          <Label required>住所ふりがな</Label>
          <Textarea
            placeholder="とうきょうとしぶやく〇〇"
            rows={3}
            {...register('addressKana')}
            error={errors.addressKana?.message}
          />
          {errors.addressKana && (
            <p className="text-red-700 text-caption mt-1">{errors.addressKana.message}</p>
          )}
        </div>
      </form>
    </StepLayout>
  );
}

