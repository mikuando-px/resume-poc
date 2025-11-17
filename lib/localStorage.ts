import { ResumeState, ResumeData, User, AuthState } from './types';

const RESUME_DATA_KEY = 'resumeData';
const SAVED_RESUMES_KEY = 'savedResumes';
const AUTH_STATE_KEY = 'authState';
const USERS_KEY = 'users';

// 現在作成中の履歴書データを保存
export const saveResumeData = (data: Partial<ResumeData>): void => {
  if (typeof window === 'undefined') return;
  
  try {
    const existingData = loadResumeData();
    const updatedData = {
      ...existingData,
      resumeData: {
        ...existingData.resumeData,
        ...data,
        updatedAt: new Date().toISOString(),
      },
      lastSaved: new Date().toISOString(),
    };
    localStorage.setItem(RESUME_DATA_KEY, JSON.stringify(updatedData));
  } catch (error) {
    console.error('Failed to save resume data:', error);
  }
};

// 現在作成中の履歴書データを読み込み
export const loadResumeData = (): ResumeState => {
  if (typeof window === 'undefined') {
    return getDefaultResumeState();
  }
  
  try {
    const data = localStorage.getItem(RESUME_DATA_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Failed to load resume data:', error);
  }
  
  return getDefaultResumeState();
};

// デフォルトの履歴書状態
const getDefaultResumeState = (): ResumeState => ({
  resumeData: {
    id: generateId(),
    education: [],
    work: [],
    licenses: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  currentStep: 1,
  completedSteps: [],
  lastSaved: '',
});

// 現在作成中の履歴書データをクリア
export const clearResumeData = (): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(RESUME_DATA_KEY);
  } catch (error) {
    console.error('Failed to clear resume data:', error);
  }
};

// 現在のステップを更新
export const updateCurrentStep = (step: number): void => {
  if (typeof window === 'undefined') return;
  
  try {
    const data = loadResumeData();
    data.currentStep = step;
    if (!data.completedSteps.includes(step - 1) && step > 1) {
      data.completedSteps.push(step - 1);
    }
    localStorage.setItem(RESUME_DATA_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to update current step:', error);
  }
};

// 保存済み履歴書一覧を取得
export const getSavedResumes = (): ResumeData[] => {
  if (typeof window === 'undefined') return [];
  
  try {
    const data = localStorage.getItem(SAVED_RESUMES_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Failed to get saved resumes:', error);
  }
  
  return [];
};

// 履歴書を保存済みリストに追加
export const saveResumeToList = (resume: ResumeData): void => {
  if (typeof window === 'undefined') return;
  
  try {
    const resumes = getSavedResumes();
    const existingIndex = resumes.findIndex(r => r.id === resume.id);
    
    if (existingIndex >= 0) {
      // 既存の履歴書を更新
      resumes[existingIndex] = {
        ...resume,
        updatedAt: new Date().toISOString(),
      };
    } else {
      // 新規履歴書を追加
      resumes.push({
        ...resume,
        createdAt: resume.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    }
    
    localStorage.setItem(SAVED_RESUMES_KEY, JSON.stringify(resumes));
  } catch (error) {
    console.error('Failed to save resume to list:', error);
  }
};

// 履歴書をIDで取得
export const getResumeById = (id: string): ResumeData | null => {
  const resumes = getSavedResumes();
  return resumes.find(r => r.id === id) || null;
};

// 履歴書を削除
export const deleteResume = (id: string): void => {
  if (typeof window === 'undefined') return;
  
  try {
    const resumes = getSavedResumes();
    const filtered = resumes.filter(r => r.id !== id);
    localStorage.setItem(SAVED_RESUMES_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Failed to delete resume:', error);
  }
};

// 履歴書を編集用にロード
export const loadResumeForEdit = (id: string): void => {
  const resume = getResumeById(id);
  if (resume) {
    const state: ResumeState = {
      resumeData: resume,
      currentStep: 1,
      completedSteps: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      lastSaved: new Date().toISOString(),
    };
    localStorage.setItem(RESUME_DATA_KEY, JSON.stringify(state));
  }
};

// ユーザー登録
export const registerUser = (email: string, password: string): User => {
  if (typeof window === 'undefined') throw new Error('Window is undefined');
  
  try {
    const users = getUsers();
    
    // メールアドレスの重複チェック
    if (users.some(u => u.email === email)) {
      throw new Error('このメールアドレスは既に登録されています');
    }
    
    const newUser: User = {
      id: generateId(),
      email,
      password, // 実際のアプリではハッシュ化が必要
      createdAt: new Date().toISOString(),
    };
    
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    
    // 自動ログイン
    setAuthState({
      isAuthenticated: true,
      currentUser: newUser,
    });
    
    return newUser;
  } catch (error) {
    console.error('Failed to register user:', error);
    throw error;
  }
};

// ユーザーログイン
export const loginUser = (email: string, password: string): User => {
  if (typeof window === 'undefined') throw new Error('Window is undefined');
  
  try {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('メールアドレスまたはパスワードが正しくありません');
    }
    
    setAuthState({
      isAuthenticated: true,
      currentUser: user,
    });
    
    return user;
  } catch (error) {
    console.error('Failed to login:', error);
    throw error;
  }
};

// ログアウト
export const logoutUser = (): void => {
  if (typeof window === 'undefined') return;
  
  setAuthState({
    isAuthenticated: false,
    currentUser: null,
  });
};

// 認証状態を取得
export const getAuthState = (): AuthState => {
  if (typeof window === 'undefined') {
    return { isAuthenticated: false, currentUser: null };
  }
  
  try {
    const data = localStorage.getItem(AUTH_STATE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Failed to get auth state:', error);
  }
  
  return { isAuthenticated: false, currentUser: null };
};

// 認証状態を設定
const setAuthState = (state: AuthState): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(AUTH_STATE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to set auth state:', error);
  }
};

// 全ユーザーを取得
const getUsers = (): User[] => {
  if (typeof window === 'undefined') return [];
  
  try {
    const data = localStorage.getItem(USERS_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Failed to get users:', error);
  }
  
  return [];
};

// ユニークIDを生成
const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

