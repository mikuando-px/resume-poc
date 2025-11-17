'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { StepLayout } from '@/components/layout/StepLayout';
import { Button } from '@/components/ui/Button';
import { loadResumeData, saveResumeToList } from '@/lib/localStorage';
import { ResumeData } from '@/lib/types';
import { genderOptions, convertToJapaneseEra } from '@/lib/masterData';

export default function ConfirmPage() {
  const router = useRouter();
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  
  useEffect(() => {
    const data = loadResumeData().resumeData;
    setResumeData(data);
  }, []);
  
  if (!resumeData) {
    return <div>読み込み中...</div>;
  }
  
  const handleEdit = (step: string) => {
    router.push(`/resume/create/${step}`);
  };
  
  const handlePreview = () => {
    router.push('/resume/create/preview');
  };
  
  const handleComplete = () => {
    // 履歴書をタイトル付きで保存
    const title = `履歴書_${resumeData.profile?.lastName || ''}${resumeData.profile?.firstName || ''}_${new Date().toLocaleDateString('ja-JP')}`;
    saveResumeToList({
      ...resumeData,
      title,
    });
    router.push('/resume/create/complete');
  };
  
  const getGenderLabel = (value?: string) => {
    return genderOptions.find(opt => opt.value === value)?.label || '-';
  };
  
  return (
    <StepLayout
      currentStep={11}
      totalSteps={12}
      title="履歴書の完成"
      description="入力内容を確認してください"
      onNext={handleComplete}
      nextLabel="完了"
      showStepper={false}
    >
      <div className="mb-6 flex justify-center">
        <Button
          variant="secondary"
          onClick={handlePreview}
          className="w-full sm:w-auto min-w-[200px]"
        >
          PDFプレビュー
        </Button>
      </div>
      
      <div className="space-y-6">
        {/* プロフィール */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-h5 text-gray-1000">プロフィール</h2>
            <Button variant="tertiary" size="xs" onClick={() => handleEdit('profile')}>
              編集
            </Button>
          </div>
          <dl className="space-y-2 text-body-sp md:text-body-pc">
            <div className="flex">
              <dt className="w-32 text-gray-700">氏名:</dt>
              <dd className="flex-1">{resumeData.profile?.lastName} {resumeData.profile?.firstName}</dd>
            </div>
            <div className="flex">
              <dt className="w-32 text-gray-700">ふりがな:</dt>
              <dd className="flex-1">{resumeData.profile?.lastNameKana} {resumeData.profile?.firstNameKana}</dd>
            </div>
            <div className="flex">
              <dt className="w-32 text-gray-700">Email:</dt>
              <dd className="flex-1">{resumeData.profile?.email}</dd>
            </div>
            <div className="flex">
              <dt className="w-32 text-gray-700">生年月日:</dt>
              <dd className="flex-1">
                {resumeData.profile?.birthYear}年{resumeData.profile?.birthMonth}月{resumeData.profile?.birthDay}日 
                ({resumeData.profile?.age}歳)
              </dd>
            </div>
            <div className="flex">
              <dt className="w-32 text-gray-700">性別:</dt>
              <dd className="flex-1">{getGenderLabel(resumeData.profile?.gender)}</dd>
            </div>
          </dl>
        </div>
        
        {/* 住所 */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-h5 text-gray-1000">住所</h2>
            <Button variant="tertiary" size="xs" onClick={() => handleEdit('address')}>
              編集
            </Button>
          </div>
          <dl className="space-y-2 text-body-sp md:text-body-pc">
            <div className="flex">
              <dt className="w-32 text-gray-700">郵便番号:</dt>
              <dd className="flex-1">〒{resumeData.address?.postalCode}</dd>
            </div>
            <div className="flex">
              <dt className="w-32 text-gray-700">住所:</dt>
              <dd className="flex-1">{resumeData.address?.address}</dd>
            </div>
            {resumeData.address?.building && (
              <div className="flex">
                <dt className="w-32 text-gray-700">建物名:</dt>
                <dd className="flex-1">{resumeData.address.building}</dd>
              </div>
            )}
            <div className="flex">
              <dt className="w-32 text-gray-700">ふりがな:</dt>
              <dd className="flex-1">{resumeData.address?.addressKana}</dd>
            </div>
          </dl>
        </div>
        
        {/* 連絡先 */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-h5 text-gray-1000">連絡先</h2>
            <Button variant="tertiary" size="xs" onClick={() => handleEdit('contact')}>
              編集
            </Button>
          </div>
          <dl className="space-y-2 text-body-sp md:text-body-pc">
            <div className="flex">
              <dt className="w-32 text-gray-700">電話番号:</dt>
              <dd className="flex-1">
                {resumeData.contact?.phone1}-{resumeData.contact?.phone2}-{resumeData.contact?.phone3}
              </dd>
            </div>
            <div className="flex">
              <dt className="w-32 text-gray-700">Email:</dt>
              <dd className="flex-1">{resumeData.contact?.email}</dd>
            </div>
          </dl>
        </div>
        
        {/* 証明写真 */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-h5 text-gray-1000">証明写真</h2>
            <Button variant="tertiary" size="xs" onClick={() => handleEdit('photo')}>
              編集
            </Button>
          </div>
          <div className="text-body-sp md:text-body-pc">
            {resumeData.photo?.url ? (
              <p className="text-gray-1000">✓ 写真が登録されています</p>
            ) : (
              <p className="text-gray-700">写真は登録されていません</p>
            )}
          </div>
        </div>
        
        {/* 学歴 */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-h5 text-gray-1000">学歴</h2>
            <Button variant="tertiary" size="xs" onClick={() => handleEdit('education')}>
              編集
            </Button>
          </div>
          <div className="space-y-2 text-body-sp md:text-body-pc">
            {resumeData.education.map((item, index) => (
              <p key={item.id}>
                {item.year}年{item.month}月 - {item.content}
              </p>
            ))}
          </div>
        </div>
        
        {/* 職歴 */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-h5 text-gray-1000">職歴</h2>
            <Button variant="tertiary" size="xs" onClick={() => handleEdit('work')}>
              編集
            </Button>
          </div>
          <div className="space-y-2 text-body-sp md:text-body-pc">
            {resumeData.work.length > 0 ? (
              resumeData.work.map((item) => (
                <p key={item.id}>
                  {item.year}年{item.month}月 - {item.content}
                </p>
              ))
            ) : (
              <p className="text-gray-700">職歴はありません</p>
            )}
          </div>
        </div>
        
        {/* 資格・免許 */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-h5 text-gray-1000">資格・免許</h2>
            <Button variant="tertiary" size="xs" onClick={() => handleEdit('license')}>
              編集
            </Button>
          </div>
          <div className="space-y-2 text-body-sp md:text-body-pc">
            {resumeData.licenses.length > 0 ? (
              resumeData.licenses.map((item) => (
                <p key={item.id}>
                  {item.year}年{item.month}月 - {item.name}
                </p>
              ))
            ) : (
              <p className="text-gray-700">資格・免許はありません</p>
            )}
          </div>
        </div>
        
        {/* 志望動機 */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-h5 text-gray-1000">志望動機</h2>
            <Button variant="tertiary" size="xs" onClick={() => handleEdit('motivation')}>
              編集
            </Button>
          </div>
          <p className="text-body-sp md:text-body-pc whitespace-pre-wrap">
            {resumeData.motivation?.content}
          </p>
        </div>
        
        {/* 本人希望欄 */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-h5 text-gray-1000">本人希望欄</h2>
            <Button variant="tertiary" size="xs" onClick={() => handleEdit('preference')}>
              編集
            </Button>
          </div>
          <dl className="space-y-2 text-body-sp md:text-body-pc">
            {resumeData.preference?.currentSalary && (
              <div className="flex">
                <dt className="w-32 text-gray-700">現在の年収:</dt>
                <dd className="flex-1">{resumeData.preference.currentSalary}万円</dd>
              </div>
            )}
            {resumeData.preference?.desiredSalary && (
              <div className="flex">
                <dt className="w-32 text-gray-700">希望年収:</dt>
                <dd className="flex-1">{resumeData.preference.desiredSalary}万円</dd>
              </div>
            )}
            <div>
              <p className="whitespace-pre-wrap">{resumeData.preference?.content}</p>
            </div>
          </dl>
        </div>
        
        {/* 作成日 */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-h5 text-gray-1000">作成日</h2>
            <Button variant="tertiary" size="xs" onClick={() => handleEdit('date')}>
              編集
            </Button>
          </div>
          <p className="text-body-sp md:text-body-pc">
            {resumeData.metadata?.creationDate && 
              new Date(resumeData.metadata.creationDate).toLocaleDateString('ja-JP', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })
            }
          </p>
        </div>
        
        {/* 保存・ダウンロード・会員登録ボタン */}
        <div className="border-t border-gray-200 pt-6 mt-8">
          <h2 className="text-h5 text-gray-1000 mb-4">保存する</h2>
          <div className="space-y-3">
            <Button
              variant="secondary"
              onClick={handlePreview}
              className="w-full"
            >
              PDFプレビュー
            </Button>
            <Button
              variant="secondary"
              onClick={() => alert('テキスト情報のダウンロード機能は準備中です')}
              className="w-full"
            >
              テキスト情報をダウンロード
            </Button>
            <Button
              variant="secondary"
              onClick={() => alert('証明写真のダウンロード機能は準備中です')}
              className="w-full"
            >
              証明写真をダウンロード
            </Button>
          </div>

          <h2 className="text-h5 text-gray-1000 mt-8 mb-4">会員登録する</h2>
          <p className="text-body-sp md:text-body-pc text-gray-700 mb-4">
            会員登録するといつでも確認&変更できます
          </p>
          <div className="space-y-3">
            <Button
              onClick={() => router.push('/auth/signup')}
              className="w-full"
            >
              会員登録
            </Button>
            <Button
              variant="secondary"
              onClick={() => router.push('/auth/login')}
              className="w-full"
            >
              ログイン
            </Button>
          </div>
        </div>
      </div>
    </StepLayout>
  );
}

