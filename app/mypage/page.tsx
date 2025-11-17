'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Header } from '@/components/layout/Header';
import { getSavedResumes, deleteResume, getAuthState, loadResumeForEdit } from '@/lib/localStorage';
import { ResumeData } from '@/lib/types';

export default function MyPage() {
  const router = useRouter();
  const [resumes, setResumes] = useState<ResumeData[]>([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  
  useEffect(() => {
    // 認証チェック
    const authState = getAuthState();
    if (!authState.isAuthenticated) {
      router.push('/auth/login');
      return;
    }
    
    // 履歴書一覧を取得
    loadResumes();
  }, [router]);
  
  const loadResumes = () => {
    const savedResumes = getSavedResumes();
    setResumes(savedResumes);
  };
  
  const handleEdit = (id: string) => {
    loadResumeForEdit(id);
    router.push('/resume/create/profile');
  };
  
  const handleDeleteConfirm = (id: string) => {
    setShowDeleteConfirm(id);
  };
  
  const handleDelete = (id: string) => {
    deleteResume(id);
    setShowDeleteConfirm(null);
    loadResumes();
  };
  
  const handleDownload = (id: string) => {
    loadResumeForEdit(id);
    router.push('/resume/create/preview');
  };
  
  const handleCreateNew = () => {
    router.push('/resume/start');
  };
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };
  
  return (
    <>
      <Header />
      <div className="min-h-[calc(100vh-64px)] bg-gray-25 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-h2 md:text-h1 text-gray-1000">マイページ</h1>
            <Button onClick={handleCreateNew}>
              新しい履歴書を作成
            </Button>
          </div>
          
          {resumes.length === 0 ? (
            <div className="bg-white rounded-lg shadow-user-view p-8 text-center">
              <p className="text-body-sp md:text-body-pc text-gray-700 mb-4">
                まだ履歴書が保存されていません
              </p>
              <Button onClick={handleCreateNew}>
                履歴書を作成する
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resumes.map((resume) => (
                <div key={resume.id} className="bg-white rounded-lg shadow-user-view p-6">
                  <div className="mb-4">
                    <h2 className="text-h5 text-gray-1000 mb-2">
                      {resume.title || `${resume.profile?.lastName} ${resume.profile?.firstName}の履歴書`}
                    </h2>
                    <div className="text-caption text-gray-700 space-y-1">
                      <p>作成日: {resume.createdAt && formatDate(resume.createdAt)}</p>
                      <p>更新日: {resume.updatedAt && formatDate(resume.updatedAt)}</p>
                    </div>
                  </div>
                  
                  <div className="border-t border-gray-100 pt-4">
                    <dl className="text-caption text-gray-700 space-y-1">
                      <div className="flex justify-between">
                        <dt>氏名:</dt>
                        <dd>{resume.profile?.lastName} {resume.profile?.firstName}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt>Email:</dt>
                        <dd className="truncate ml-2">{resume.profile?.email}</dd>
                      </div>
                    </dl>
                  </div>
                  
                  <div className="mt-6 space-y-2">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleDownload(resume.id)}
                      className="w-full"
                    >
                      PDFダウンロード
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleEdit(resume.id)}
                      className="w-full"
                    >
                      編集
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleDeleteConfirm(resume.id)}
                      className="w-full text-red-700 border-red-600 hover:bg-red-50"
                    >
                      削除
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      {/* 削除確認モーダル */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-lg shadow-dialog p-6 max-w-md w-full">
            <h2 className="text-h4 text-gray-1000 mb-4">履歴書を削除しますか？</h2>
            <p className="text-body-sp md:text-body-pc text-gray-700 mb-6">
              この操作は取り消せません。本当に削除してもよろしいですか？
            </p>
            <div className="flex gap-4">
              <Button
                variant="secondary"
                onClick={() => setShowDeleteConfirm(null)}
                className="flex-1"
              >
                キャンセル
              </Button>
              <Button
                onClick={() => handleDelete(showDeleteConfirm)}
                className="flex-1 bg-red-600 hover:bg-red-700 focus:bg-red-800"
              >
                削除する
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

