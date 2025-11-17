// 性別の型定義
export type Gender = 'male' | 'female' | 'not_specified' | 'not_displayed';

// プロフィール情報
export interface ResumeProfile {
  lastName: string;
  firstName: string;
  lastNameKana: string;
  firstNameKana: string;
  email: string;
  birthYear: number;
  birthMonth: number;
  birthDay: number;
  age: number;
  gender: Gender;
}

// 住所情報
export interface ResumeAddress {
  postalCode: string;
  address: string;
  building?: string;
  addressKana: string;
}

// 連絡先情報
export interface ResumeContact {
  phone1: string; // 市外局番
  phone2: string; // 市内局番
  phone3: string; // 加入者番号
  email: string;
}

// 証明写真
export interface ResumePhoto {
  url?: string;
  fileName?: string;
}

// 学歴項目
export interface EducationItem {
  id: string;
  year: number;
  month: number;
  content: string;
  order: number;
}

// 職歴項目
export interface WorkItem {
  id: string;
  year: number;
  month: number;
  content: string;
  order: number;
}

// 資格・免許項目
export interface LicenseItem {
  id: string;
  year: number;
  month: number;
  name: string;
  order: number;
}

// 志望動機
export interface ResumeMotivation {
  content: string;
}

// 本人希望欄
export interface ResumePreference {
  currentSalary?: number;
  desiredSalary?: number;
  content: string;
}

// 作成日
export interface ResumeMetadata {
  creationDate: string;
  showEducationEnd: boolean;
  showWorkEnd: boolean;
  showLicenseEnd: boolean;
}

// 履歴書データ全体
export interface ResumeData {
  id: string;
  title?: string;
  profile?: ResumeProfile;
  address?: ResumeAddress;
  contact?: ResumeContact;
  photo?: ResumePhoto;
  education: EducationItem[];
  work: WorkItem[];
  licenses: LicenseItem[];
  motivation?: ResumeMotivation;
  preference?: ResumePreference;
  metadata?: ResumeMetadata;
  createdAt: string;
  updatedAt: string;
}

// 履歴書の状態管理
export interface ResumeState {
  resumeData: ResumeData;
  currentStep: number;
  completedSteps: number[];
  lastSaved: string;
}

// ユーザー情報
export interface User {
  id: string;
  email: string;
  password: string;
  createdAt: string;
}

// 認証状態
export interface AuthState {
  isAuthenticated: boolean;
  currentUser: User | null;
}

