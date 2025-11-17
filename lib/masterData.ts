// 性別選択肢
export const genderOptions = [
  { value: 'male', label: '男性' },
  { value: 'female', label: '女性' },
  { value: 'not_specified', label: '記入しない' },
  { value: 'not_displayed', label: '表示しない' },
];

// 都道府県マスタ
export const prefectures = [
  '北海道', '青森県', '岩手県', '宮城県', '秋田県', '山形県', '福島県',
  '茨城県', '栃木県', '群馬県', '埼玉県', '千葉県', '東京都', '神奈川県',
  '新潟県', '富山県', '石川県', '福井県', '山梨県', '長野県',
  '岐阜県', '静岡県', '愛知県', '三重県',
  '滋賀県', '京都府', '大阪府', '兵庫県', '奈良県', '和歌山県',
  '鳥取県', '島根県', '岡山県', '広島県', '山口県',
  '徳島県', '香川県', '愛媛県', '高知県',
  '福岡県', '佐賀県', '長崎県', '熊本県', '大分県', '宮崎県', '鹿児島県', '沖縄県',
];

// 郵便番号のダミーデータ
export const dummyAddresses: Record<string, string> = {
  '1000001': '東京都千代田区千代田',
  '1500000': '東京都渋谷区',
  '5300000': '大阪府大阪市北区',
  '1050000': '東京都港区',
  '2200000': '神奈川県横浜市西区',
  '6000000': '京都府京都市下京区',
  '8100000': '福岡県福岡市中央区',
  '9800000': '宮城県仙台市青葉区',
  '0600000': '北海道札幌市中央区',
  '4600000': '愛知県名古屋市中区',
};

// 郵便番号から住所を取得
export const getAddressByPostalCode = (postalCode: string): string => {
  return dummyAddresses[postalCode] || '';
};

// 資格・免許の例文
export const licenseExamples = [
  '普通自動車第一種運転免許（AT限定）',
  '普通自動車第一種運転免許',
  'TOEIC 800点',
  'TOEIC 900点',
  '日商簿記検定2級',
  '日商簿記検定3級',
  '実用英語技能検定2級',
  '実用英語技能検定準1級',
  '基本情報技術者',
  '応用情報技術者',
  'ITパスポート',
  'MOS（Microsoft Office Specialist）Excel',
  'MOS（Microsoft Office Specialist）Word',
  'ファイナンシャルプランナー2級',
  'ファイナンシャルプランナー3級',
  '宅地建物取引士',
  '社会保険労務士',
  '行政書士',
  '中小企業診断士',
  '秘書検定2級',
  '秘書検定準1級',
];

// 志望動機の例文
export const motivationExamples = [
  '貴社の革新的な技術と社会貢献への取り組みに強く共感し、応募いたしました。私はこれまでの経験で培った専門知識とスキルを活かし、貴社の発展に貢献したいと考えております。特に、貴社が取り組んでいる新規事業に大変興味を持っており、自身のスキルを活かして新しい価値を創造していきたいと考えています。また、チームワークを重視する貴社の企業文化の中で、仲間と協力しながら成長していきたいと思っております。',
  
  '貴社の企業理念である「お客様第一」に深く感銘を受け、ぜひ貴社の一員として働きたいと思い応募いたしました。前職では顧客対応の最前線で業務に従事し、お客様のニーズを的確に把握し、満足度の向上に貢献してまいりました。この経験を活かして、貴社のビジョン実現に貢献したいと考えております。また、成長意欲の高い環境で自己成長を続けながら、チームとともに成果を上げていきたいと思います。',
  
  '貴社の業界におけるリーディングカンパニーとしての地位と、常に挑戦を続ける姿勢に魅力を感じ、応募いたしました。前職では営業職として従事し、新規顧客の開拓や既存顧客との関係構築に注力してまいりました。この経験とスキルを貴社の事業拡大に活かし、より多くのお客様に価値を提供できるよう尽力したいと考えております。貴社の一員として、新しい市場の開拓にも挑戦したいと思っております。',
];

// 本人希望欄の例文
export const preferenceExamples = [
  '貴社の規定に従います',
  '特になし',
  '勤務地について相談させていただけますと幸いです',
  '現在の住居から通勤可能な範囲での勤務を希望いたします',
];

// 学歴の自動入力（生年月日から計算）
export const generateEducationFromBirthDate = (birthYear: number): Array<{ year: number; month: number; content: string }> => {
  return [
    { year: birthYear + 6, month: 4, content: '○○小学校 入学' },
    { year: birthYear + 12, month: 3, content: '○○小学校 卒業' },
    { year: birthYear + 12, month: 4, content: '○○中学校 入学' },
    { year: birthYear + 15, month: 3, content: '○○中学校 卒業' },
    { year: birthYear + 15, month: 4, content: '○○高等学校 入学' },
    { year: birthYear + 18, month: 3, content: '○○高等学校 卒業' },
    { year: birthYear + 18, month: 4, content: '○○大学 ○○学部 入学' },
    { year: birthYear + 22, month: 3, content: '○○大学 ○○学部 卒業' },
  ];
};

// 年号変換（西暦から和暦へ）
export const convertToJapaneseEra = (year: number): string => {
  if (year >= 2019) {
    return `令和${year - 2018}年`;
  } else if (year >= 1989) {
    return `平成${year - 1988}年`;
  } else if (year >= 1926) {
    return `昭和${year - 1925}年`;
  } else if (year >= 1912) {
    return `大正${year - 1911}年`;
  } else {
    return `明治${year - 1867}年`;
  }
};

// 月のゼロ埋め
export const formatMonth = (month: number): string => {
  return month.toString().padStart(2, '0');
};

// 年齢計算
export const calculateAge = (birthYear: number, birthMonth: number, birthDay: number): number => {
  const today = new Date();
  let age = today.getFullYear() - birthYear;
  const monthDiff = today.getMonth() + 1 - birthMonth;
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDay)) {
    age--;
  }
  
  return age;
};

