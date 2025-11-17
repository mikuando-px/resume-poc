# 履歴書作成システム PoC

Next.js 14 + TypeScript + Tailwind CSSで構築された履歴書作成システムのモックアプリケーションです。

## 機能

### ユーザー機能
- **履歴書作成フロー（10ステップ）**
  1. プロフィール入力（氏名、生年月日、性別）
  2. 住所入力（郵便番号検索機能付き）
  3. 連絡先入力（電話番号、Email）
  4. 証明写真アップロード
  5. 学歴入力（複数項目追加・自動入力機能）
  6. 職歴入力（複数項目追加）
  7. 資格・免許入力（例文から追加機能）
  8. 志望動機入力（例文から追加機能）
  9. 本人希望欄入力（年収入力、例文から追加機能）
  10. 作成日入力

- **確認・完了**
  - 入力内容の確認画面（各セクション編集可能）
  - PDFプレビュー機能
  - JIS履歴書フォーマットでのPDF生成・ダウンロード

- **会員機能**
  - 簡易会員登録（メールアドレス + パスワード）
  - ログイン/ログアウト
  - マイページでの履歴書管理
  - 履歴書の編集・削除・ダウンロード

### デザインシステム
- AI面接デザインシステムに準拠
- スマホファーストのレスポンシブデザイン
- カスタムカラーパレット（Purple、Gold、Gray）
- タイポグラフィシステム

## 技術スタック

- **フレームワーク**: Next.js 14 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **フォーム管理**: React Hook Form + Zod
- **PDF生成**: jsPDF + html2canvas
- **データ保存**: LocalStorage
- **フォント**: Noto Sans JP

## セットアップ

### 前提条件
- Node.js 18.x以上
- npm または yarn

### インストール

```bash
# 依存パッケージのインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで http://localhost:3000 を開いてください。

### ビルド

```bash
# 本番ビルド
npm run build

# 本番サーバーの起動
npm start
```

## プロジェクト構成

```
resume-poc/
├── app/                          # Next.js App Router
│   ├── page.tsx                 # TOP画面
│   ├── resume/                  # 履歴書作成
│   │   ├── start/              # 作成開始画面
│   │   └── create/             # 入力フロー（STEP1〜12）
│   ├── auth/                    # 認証
│   │   ├── signup/             # 会員登録
│   │   └── login/              # ログイン
│   └── mypage/                  # マイページ
├── components/                   # Reactコンポーネント
│   ├── ui/                      # UIコンポーネント
│   ├── layout/                  # レイアウトコンポーネント
│   └── resume/                  # 履歴書関連コンポーネント
├── lib/                         # ユーティリティ
│   ├── types.ts                # 型定義
│   ├── validation.ts           # バリデーションスキーマ
│   ├── localStorage.ts         # LocalStorage管理
│   ├── masterData.ts           # マスタデータ
│   └── pdfGenerator.ts         # PDF生成ロジック
└── public/                      # 静的ファイル
```

## データ構造

### LocalStorageキー
- `resumeData`: 現在作成中の履歴書データ
- `savedResumes`: 保存済み履歴書の配列
- `authState`: 認証状態（isAuthenticated、currentUser）
- `users`: ユーザー情報の配列

### 履歴書データ構造
```typescript
interface ResumeData {
  id: string;
  title?: string;
  profile?: ResumeProfile;      // プロフィール
  address?: ResumeAddress;      // 住所
  contact?: ResumeContact;      // 連絡先
  photo?: ResumePhoto;          // 証明写真
  education: EducationItem[];   // 学歴
  work: WorkItem[];             // 職歴
  licenses: LicenseItem[];      // 資格・免許
  motivation?: ResumeMotivation; // 志望動機
  preference?: ResumePreference; // 本人希望欄
  metadata?: ResumeMetadata;    // メタデータ
  createdAt: string;
  updatedAt: string;
}
```

## 主要機能

### 1. フォーム入力
- React Hook Formによる効率的なフォーム管理
- Zodによるバリデーション
- リアルタイムエラー表示
- LocalStorageへの自動保存

### 2. PDF生成
- JIS B5サイズ（182mm × 257mm）に対応
- html2canvasでHTML要素をキャプチャ
- jsPDFでPDF変換
- 日本語フォント対応

### 3. 認証機能
- LocalStorageベースの簡易認証
- メールアドレス + パスワード
- ログイン状態の永続化

### 4. マイページ
- 複数履歴書の一覧表示
- 履歴書の編集（既存データをロード）
- 履歴書の削除（確認ダイアログ付き）
- 個別のPDFダウンロード

## 注意事項

### モック機能
- **認証**: 本番環境ではサーバーサイド認証が必要
- **データ保存**: LocalStorageのみ。実際にはデータベースが必要
- **郵便番号検索**: ダミーデータのみ対応

### セキュリティ
- パスワードは平文で保存（モックのため）
- 本番環境では適切な暗号化とセキュリティ対策が必要

### ブラウザ対応
- モダンブラウザ（Chrome、Firefox、Safari、Edge）
- LocalStorageが有効なブラウザ

## ライセンス

このプロジェクトはPoCであり、商用利用は想定していません。

## 連絡先

プロジェクトに関する質問や問題がある場合は、開発チームにお問い合わせください。
