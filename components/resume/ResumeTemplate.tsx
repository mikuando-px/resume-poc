import React from 'react';
import { ResumeData } from '@/lib/types';
import { convertToJapaneseEra, genderOptions } from '@/lib/masterData';
import Image from 'next/image';

interface ResumeTemplateProps {
  data: ResumeData;
}

export const ResumeTemplate: React.FC<ResumeTemplateProps> = ({ data }) => {
  const getGenderLabel = (value?: string) => {
    const option = genderOptions.find(opt => opt.value === value);
    if (value === 'not_displayed') return '';
    return option?.label || '';
  };
  
  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
  };
  
  return (
    <div
      id="resume-template"
      className="bg-white p-8"
      style={{
        width: '182mm',
        minHeight: '257mm',
        fontFamily: 'Noto Sans JP, sans-serif',
      }}
    >
      {/* タイトル */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold">履歴書</h1>
      </div>
      
      {/* 作成日 */}
      <div className="text-right mb-4 text-sm">
        {data.metadata?.creationDate && formatDate(data.metadata.creationDate)}
      </div>
      
      {/* 基本情報セクション */}
      <div className="border-2 border-black mb-4">
        <div className="grid grid-cols-12">
          {/* 左側：氏名、生年月日、住所など */}
          <div className="col-span-9 border-r-2 border-black">
            {/* 氏名 */}
            <div className="border-b-2 border-black p-2">
              <div className="text-xs mb-1">ふりがな</div>
              <div className="text-sm mb-2">
                {data.profile?.lastNameKana} {data.profile?.firstNameKana}
              </div>
              <div className="text-xs mb-1">氏名</div>
              <div className="text-2xl font-bold">
                {data.profile?.lastName} {data.profile?.firstName}
              </div>
            </div>
            
            {/* 生年月日・性別 */}
            <div className="border-b-2 border-black p-2 grid grid-cols-2">
              <div>
                <span className="text-xs">生年月日: </span>
                <span className="text-sm">
                  {data.profile?.birthYear && convertToJapaneseEra(data.profile.birthYear)}
                  {data.profile?.birthMonth}月{data.profile?.birthDay}日
                  （満{data.profile?.age}歳）
                </span>
              </div>
              <div>
                <span className="text-xs">性別: </span>
                <span className="text-sm">{getGenderLabel(data.profile?.gender)}</span>
              </div>
            </div>
            
            {/* 住所 */}
            <div className="border-b-2 border-black p-2">
              <div className="text-xs mb-1">ふりがな</div>
              <div className="text-sm mb-2">{data.address?.addressKana}</div>
              <div className="text-xs mb-1">現住所</div>
              <div className="text-sm">
                〒{data.address?.postalCode}
              </div>
              <div className="text-sm">
                {data.address?.address}
              </div>
              {data.address?.building && (
                <div className="text-sm">{data.address.building}</div>
              )}
            </div>
            
            {/* 連絡先 */}
            <div className="p-2">
              <div className="text-xs mb-1">連絡先</div>
              <div className="text-sm">
                電話: {data.contact?.phone1}-{data.contact?.phone2}-{data.contact?.phone3}
              </div>
              <div className="text-sm">
                Email: {data.contact?.email}
              </div>
            </div>
          </div>
          
          {/* 右側：証明写真 */}
          <div className="col-span-3 flex items-center justify-center p-2">
            {data.photo?.url ? (
              <div className="relative w-full h-40">
                <Image
                  src={data.photo.url}
                  alt="証明写真"
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="w-full h-40 border border-gray-400 flex items-center justify-center text-xs text-gray-500">
                写真
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* 学歴・職歴セクション */}
      <div className="border-2 border-black mb-4">
        <div className="border-b-2 border-black p-2 bg-gray-100 text-center font-bold">
          学歴・職歴
        </div>
        <div className="p-2">
          <table className="w-full text-sm">
            <tbody>
              {/* 学歴 */}
              <tr>
                <td colSpan={2} className="py-2 text-center font-bold">学歴</td>
              </tr>
              {data.education.map((item) => (
                <tr key={item.id}>
                  <td className="py-1 w-32">
                    {convertToJapaneseEra(item.year)} {item.month}月
                  </td>
                  <td className="py-1">{item.content}</td>
                </tr>
              ))}
              {!data.metadata?.showEducationEnd && (
                <tr>
                  <td colSpan={2} className="py-1 text-right">以上</td>
                </tr>
              )}
              
              {/* 職歴 */}
              {data.work.length > 0 && (
                <>
                  <tr>
                    <td colSpan={2} className="py-2 text-center font-bold">職歴</td>
                  </tr>
                  {data.work.map((item) => (
                    <tr key={item.id}>
                      <td className="py-1 w-32">
                        {convertToJapaneseEra(item.year)} {item.month}月
                      </td>
                      <td className="py-1">{item.content}</td>
                    </tr>
                  ))}
                  {!data.metadata?.showWorkEnd && (
                    <tr>
                      <td colSpan={2} className="py-1 text-right">以上</td>
                    </tr>
                  )}
                </>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* 資格・免許セクション */}
      {data.licenses.length > 0 && (
        <div className="border-2 border-black mb-4">
          <div className="border-b-2 border-black p-2 bg-gray-100 text-center font-bold">
            免許・資格
          </div>
          <div className="p-2">
            <table className="w-full text-sm">
              <tbody>
                {data.licenses.map((item) => (
                  <tr key={item.id}>
                    <td className="py-1 w-32">
                      {convertToJapaneseEra(item.year)} {item.month}月
                    </td>
                    <td className="py-1">{item.name}</td>
                  </tr>
                ))}
                {!data.metadata?.showLicenseEnd && (
                  <tr>
                    <td colSpan={2} className="py-1 text-right">以上</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      {/* 志望動機セクション */}
      {data.motivation?.content && (
        <div className="border-2 border-black mb-4">
          <div className="border-b-2 border-black p-2 bg-gray-100 text-center font-bold">
            志望動機
          </div>
          <div className="p-4">
            <p className="text-sm whitespace-pre-wrap leading-relaxed">
              {data.motivation.content}
            </p>
          </div>
        </div>
      )}
      
      {/* 本人希望欄セクション */}
      {data.preference?.content && (
        <div className="border-2 border-black">
          <div className="border-b-2 border-black p-2 bg-gray-100 text-center font-bold">
            本人希望欄
          </div>
          <div className="p-4">
            {(data.preference.currentSalary || data.preference.desiredSalary) && (
              <div className="mb-2 text-sm">
                {data.preference.currentSalary && (
                  <div>現在の年収: {data.preference.currentSalary}万円</div>
                )}
                {data.preference.desiredSalary && (
                  <div>希望年収: {data.preference.desiredSalary}万円</div>
                )}
              </div>
            )}
            <p className="text-sm whitespace-pre-wrap leading-relaxed">
              {data.preference.content}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

