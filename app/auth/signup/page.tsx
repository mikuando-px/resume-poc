'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Header } from '@/components/layout/Header';
import { signupSchema } from '@/lib/validation';
import { registerUser } from '@/lib/localStorage';

interface SignupForm {
  email: string;
  password: string;
  confirmPassword: string;
}

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState('');
  
  const { register, handleSubmit, formState: { errors } } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: 'yamada.taro@example.com',
      password: 'password123',
      confirmPassword: 'password123',
    },
  });
  
  const onSubmit = (data: SignupForm) => {
    try {
      registerUser(data.email, data.password);
      // 会員登録成功後、マイページへ遷移
      router.push('/mypage');
    } catch (err: any) {
      setError(err.message || '会員登録に失敗しました');
    }
  };
  
  return (
    <>
      <Header />
      <div className="min-h-[calc(100vh-64px)] bg-gray-0 flex items-center justify-center px-4 py-8">
        <div className="max-w-md w-full bg-white rounded-lg shadow-user-view p-6 md:p-8">
          <h1 className="text-h2 md:text-h1 text-gray-1000 mb-2 text-center">会員登録</h1>
          <p className="text-body-sp md:text-body-pc text-gray-700 mb-6 text-center">
            履歴書を保存して管理できます
          </p>
          
          {error && (
            <div className="bg-red-50 border border-red-600 rounded-lg p-4 mb-6">
              <p className="text-red-700 text-body-sp md:text-body-pc">{error}</p>
            </div>
          )}
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <Label required>メールアドレス</Label>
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
            
            <div>
              <Label required>パスワード</Label>
              <Input
                type="password"
                placeholder="8文字以上"
                {...register('password')}
                error={errors.password?.message}
              />
              {errors.password && (
                <p className="text-red-700 text-caption mt-1">{errors.password.message}</p>
              )}
            </div>
            
            <div>
              <Label required>パスワード（確認）</Label>
              <Input
                type="password"
                placeholder="もう一度入力してください"
                {...register('confirmPassword')}
                error={errors.confirmPassword?.message}
              />
              {errors.confirmPassword && (
                <p className="text-red-700 text-caption mt-1">{errors.confirmPassword.message}</p>
              )}
            </div>
            
            <Button type="submit" size="lg" className="w-full">
              会員登録
            </Button>
          </form>
          
          <div className="mt-6 text-center">
            <p className="text-body-sp md:text-body-pc text-gray-700">
              すでにアカウントをお持ちの方は
            </p>
            <Button
              variant="tertiary"
              onClick={() => router.push('/auth/login')}
              className="mt-2"
            >
              ログイン
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

