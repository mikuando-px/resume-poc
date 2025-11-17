import { z } from 'zod';

// プロフィールのバリデーションスキーマ（すべてoptional）
export const profileSchema = z.object({
  lastName: z.string().optional(),
  firstName: z.string().optional(),
  lastNameKana: z.string().optional(),
  firstNameKana: z.string().optional(),
  email: z.string().optional(),
  birthYear: z.number().optional(),
  birthMonth: z.number().optional(),
  birthDay: z.number().optional(),
  age: z.number().optional(),
  gender: z.enum(['male', 'female', 'not_specified', 'not_displayed']).optional(),
});

// 住所のバリデーションスキーマ（すべてoptional）
export const addressSchema = z.object({
  postalCode: z.string().optional(),
  address: z.string().optional(),
  building: z.string().optional(),
  addressKana: z.string().optional(),
});

// 連絡先のバリデーションスキーマ（すべてoptional）
export const contactSchema = z.object({
  phone1: z.string().optional(),
  phone2: z.string().optional(),
  phone3: z.string().optional(),
  email: z.string().optional(),
});

// 学歴項目のバリデーションスキーマ
export const educationItemSchema = z.object({
  id: z.string(),
  year: z.number().min(1900, '有効な年を入力してください').max(new Date().getFullYear() + 10, '未来の年は入力できません'),
  month: z.number().min(1, '月は1〜12の範囲で入力してください').max(12, '月は1〜12の範囲で入力してください'),
  content: z.string().min(1, '学歴を入力してください').max(200, '学歴は200文字以内で入力してください'),
  order: z.number(),
});

// 職歴項目のバリデーションスキーマ
export const workItemSchema = z.object({
  id: z.string(),
  year: z.number().min(1900, '有効な年を入力してください').max(new Date().getFullYear() + 10, '未来の年は入力できません'),
  month: z.number().min(1, '月は1〜12の範囲で入力してください').max(12, '月は1〜12の範囲で入力してください'),
  content: z.string().min(1, '職歴を入力してください').max(200, '職歴は200文字以内で入力してください'),
  order: z.number(),
});

// 資格・免許項目のバリデーションスキーマ
export const licenseItemSchema = z.object({
  id: z.string(),
  year: z.number().min(1900, '有効な年を入力してください').max(new Date().getFullYear() + 10, '未来の年は入力できません'),
  month: z.number().min(1, '月は1〜12の範囲で入力してください').max(12, '月は1〜12の範囲で入力してください'),
  name: z.string().min(1, '資格・免許を入力してください').max(200, '資格・免許は200文字以内で入力してください'),
  order: z.number(),
});

// 志望動機のバリデーションスキーマ（optional）
export const motivationSchema = z.object({
  content: z.string().optional(),
});

// 本人希望欄のバリデーションスキーマ（optional）
export const preferenceSchema = z.object({
  currentSalary: z.number().optional(),
  desiredSalary: z.number().optional(),
  content: z.string().optional(),
});

// 作成日のバリデーションスキーマ（optional）
export const metadataSchema = z.object({
  creationDate: z.string().optional(),
  showEducationEnd: z.boolean().optional(),
  showWorkEnd: z.boolean().optional(),
  showLicenseEnd: z.boolean().optional(),
});

// 会員登録のバリデーションスキーマ（optional）
export const signupSchema = z.object({
  email: z.string().optional(),
  password: z.string().optional(),
  confirmPassword: z.string().optional(),
});

// ログインのバリデーションスキーマ（optional）
export const loginSchema = z.object({
  email: z.string().optional(),
  password: z.string().optional(),
});

