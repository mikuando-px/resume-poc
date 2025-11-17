import { ResumeProfile, ResumeAddress, ResumeContact, EducationItem, WorkItem, LicenseItem, ResumeMotivation, ResumePreference } from './types';

// ダミープロフィールデータ
export const dummyProfile: ResumeProfile = {
  lastName: '山田',
  firstName: '太郎',
  lastNameKana: 'やまだ',
  firstNameKana: 'たろう',
  email: 'yamada.taro@example.com',
  birthYear: 1995,
  birthMonth: 4,
  birthDay: 15,
  age: 29,
  gender: 'male',
};

// ダミー住所データ
export const dummyAddress: ResumeAddress = {
  postalCode: '1500000',
  address: '東京都渋谷区渋谷1-2-3',
  building: 'サンプルマンション101号室',
  addressKana: 'とうきょうとしぶやくしぶや',
};

// ダミー連絡先データ
export const dummyContact: ResumeContact = {
  phone1: '03',
  phone2: '1234',
  phone3: '5678',
  email: 'yamada.taro@example.com',
};

// ダミー学歴データ
export const dummyEducation: EducationItem[] = [
  {
    id: '1',
    year: 2001,
    month: 4,
    content: '東京都立○○小学校 入学',
    order: 0,
  },
  {
    id: '2',
    year: 2007,
    month: 3,
    content: '東京都立○○小学校 卒業',
    order: 1,
  },
  {
    id: '3',
    year: 2007,
    month: 4,
    content: '東京都立○○中学校 入学',
    order: 2,
  },
  {
    id: '4',
    year: 2010,
    month: 3,
    content: '東京都立○○中学校 卒業',
    order: 3,
  },
  {
    id: '5',
    year: 2010,
    month: 4,
    content: '東京都立○○高等学校 入学',
    order: 4,
  },
  {
    id: '6',
    year: 2013,
    month: 3,
    content: '東京都立○○高等学校 卒業',
    order: 5,
  },
  {
    id: '7',
    year: 2013,
    month: 4,
    content: '○○大学 経済学部 入学',
    order: 6,
  },
  {
    id: '8',
    year: 2017,
    month: 3,
    content: '○○大学 経済学部 卒業',
    order: 7,
  },
];

// ダミー職歴データ
export const dummyWork: WorkItem[] = [
  {
    id: '1',
    year: 2017,
    month: 4,
    content: '株式会社○○ 入社',
    order: 0,
  },
  {
    id: '2',
    year: 2020,
    month: 3,
    content: '株式会社○○ 退社',
    order: 1,
  },
  {
    id: '3',
    year: 2020,
    month: 4,
    content: '株式会社△△ 入社',
    order: 2,
  },
  {
    id: '4',
    year: 2024,
    month: 10,
    content: '株式会社△△ 退社',
    order: 3,
  },
];

// ダミー資格データ
export const dummyLicenses: LicenseItem[] = [
  {
    id: '1',
    year: 2013,
    month: 3,
    name: '普通自動車第一種運転免許',
    order: 0,
  },
  {
    id: '2',
    year: 2016,
    month: 6,
    name: 'TOEIC 850点',
    order: 1,
  },
  {
    id: '3',
    year: 2018,
    month: 11,
    name: '日商簿記検定2級',
    order: 2,
  },
];

// ダミー志望動機データ
export const dummyMotivation: ResumeMotivation = {
  content: '貴社の革新的な技術と社会貢献への取り組みに強く共感し、応募いたしました。私はこれまでの経験で培った専門知識とスキルを活かし、貴社の発展に貢献したいと考えております。特に、貴社が取り組んでいる新規事業に大変興味を持っており、自身のスキルを活かして新しい価値を創造していきたいと考えています。また、チームワークを重視する貴社の企業文化の中で、仲間と協力しながら成長していきたいと思っております。',
};

// ダミー本人希望欄データ
export const dummyPreference: ResumePreference = {
  currentSalary: 450,
  desiredSalary: 500,
  content: '貴社の規定に従います',
};

