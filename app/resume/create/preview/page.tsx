'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Header } from '@/components/layout/Header';
import { ResumeTemplate } from '@/components/resume/ResumeTemplate';
import { loadResumeData } from '@/lib/localStorage';
import { ResumeData } from '@/lib/types';
import { generateAndDownloadPDF } from '@/lib/pdfGenerator';

export default function PreviewPage() {
  const router = useRouter();
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  
  useEffect(() => {
    const data = loadResumeData().resumeData;
    setResumeData(data);
  }, []);
  
  const handleDownload = async () => {
    setIsGenerating(true);
    try {
      const fileName = `履歴書_${resumeData?.profile?.lastName || ''}${resumeData?.profile?.firstName || ''}_${new Date().toISOString().split('T')[0]}.pdf`;
      await generateAndDownloadPDF('resume-template', fileName);
    } catch (error) {
      console.error('PDF生成エラー:', error);
      alert('PDFの生成に失敗しました');
    } finally {
      setIsGenerating(false);
    }
  };
  
  const handleBack = () => {
    router.back();
  };
  
  if (!resumeData) {
    return (
      <>
        <Header />
        <div className="min-h-[calc(100vh-64px)] bg-gray-0 flex items-center justify-center">
          <p className="text-body-sp md:text-body-pc">読み込み中...</p>
        </div>
      </>
    );
  }
  
  return (
    <>
      <Header />
      <div className="min-h-[calc(100vh-64px)] bg-gray-25 py-8">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h1 className="text-h2 md:text-h1 text-gray-1000">PDFプレビュー</h1>
            <div className="flex gap-4 w-full sm:w-auto">
              <Button
                variant="secondary"
                onClick={handleBack}
                className="flex-1 sm:flex-none"
              >
                戻る
              </Button>
              <Button
                onClick={handleDownload}
                disabled={isGenerating}
                className="flex-1 sm:flex-none"
              >
                {isGenerating ? 'PDF生成中...' : 'PDFダウンロード'}
              </Button>
            </div>
          </div>
          
          <div className="bg-gray-200 p-4 rounded-lg overflow-auto">
            <div className="flex justify-center">
              <div className="bg-white shadow-dialog">
                <ResumeTemplate data={resumeData} />
              </div>
            </div>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-caption text-gray-700">
              ※ プレビューは実際のPDFと若干異なる場合があります
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

