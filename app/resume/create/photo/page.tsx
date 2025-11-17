'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { StepLayout } from '@/components/layout/StepLayout';
import { Button } from '@/components/ui/Button';
import { Label } from '@/components/ui/Label';
import { saveResumeData, loadResumeData, updateCurrentStep } from '@/lib/localStorage';
import Image from 'next/image';

export default function PhotoPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [photoUrl, setPhotoUrl] = useState<string>(loadResumeData().resumeData.photo?.url || '');
  const [fileName, setFileName] = useState<string>(loadResumeData().resumeData.photo?.fileName || '');
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // 画像をBase64に変換してLocalStorageに保存
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setPhotoUrl(base64String);
        setFileName(file.name);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleRemove = () => {
    setPhotoUrl('');
    setFileName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  
  const handleNext = () => {
    saveResumeData({ 
      photo: { 
        url: photoUrl,
        fileName: fileName,
      } 
    });
    updateCurrentStep(5);
    router.push('/resume/create/education');
  };
  
  const handleSkip = () => {
    saveResumeData({ photo: {} });
    updateCurrentStep(5);
    router.push('/resume/create/education');
  };
  
  return (
    <StepLayout
      currentStep={4}
      title="証明写真をアップロード"
      description="証明写真をアップロードしてください（任意）"
      onNext={handleNext}
      nextLabel={photoUrl ? '次へ' : 'スキップ'}
    >
      <div className="space-y-6">
        <div>
          <Label>証明写真</Label>
          <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center">
            {photoUrl ? (
              <div className="space-y-4">
                <div className="relative w-40 h-52 mx-auto">
                  <Image
                    src={photoUrl}
                    alt="証明写真"
                    fill
                    className="object-cover rounded"
                  />
                </div>
                <p className="text-body-pc text-gray-700">{fileName}</p>
                <div className="flex gap-2 justify-center">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={handleUploadClick}
                  >
                    変更
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={handleRemove}
                  >
                    削除
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="w-40 h-52 mx-auto bg-gray-100 rounded flex items-center justify-center">
                  <span className="text-gray-500 text-caption">プレビュー</span>
                </div>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleUploadClick}
                >
                  ファイルを選択
                </Button>
                <p className="text-caption text-gray-700">
                  推奨サイズ: 縦4cm × 横3cm（縦横比 4:3）
                </p>
              </div>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
        
        {!photoUrl && (
          <div className="text-center">
            <Button
              type="button"
              variant="tertiary"
              onClick={handleSkip}
            >
              写真なしで次へ進む
            </Button>
          </div>
        )}
      </div>
    </StepLayout>
  );
}

