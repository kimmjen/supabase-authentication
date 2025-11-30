# 🔐 Supabase Authentication

React + TypeScript + Vite 기반의 Supabase 인증 시스템 구현 프로젝트

## 📋 목차

- [기능](#-기능)
- [기술 스택](#-기술-스택)
- [시작하기](#-시작하기)
- [OAuth 설정](#-oauth-설정)
- [프로젝트 구조](#-프로젝트-구조)
- [환경 변수](#-환경-변수)

---

## ✨ 기능

### 인증 방법
- 📧 **Email/Password 인증**
  - 회원가입
  - 로그인
  - 로그아웃
  - 이메일 인증 (선택사항)

- 🔵 **소셜 로그인 (OAuth 2.0)**
  - Google OAuth
  - GitHub OAuth
  - Kakao OAuth
  - 원클릭 소셜 로그인
  - 자동 계정 생성
  - 빠른 인증 프로세스

### 핵심 기능
- 🔄 **자동 세션 관리**
  - 실시간 인증 상태 업데이트
  - 페이지 새로고침 시 세션 유지
  - 자동 토큰 갱신

- 🎨 **모던 UI/UX**
  - Glassmorphism 디자인
  - 그라데이션 액센트
  - 부드러운 애니메이션
  - 반응형 디자인 (모바일/태블릿/데스크톱)
  - 로딩 스켈레톤 (Shimmer 효과)
  - Toast 알림 시스템
  - 실시간 폼 검증
  - 비밀번호 강도 표시기
  - 리플 효과 & 마이크로 인터랙션
  - WCAG 2.1 접근성 준수

- 🛡️ **타입 안전성**
  - TypeScript 완전 지원
  - 엄격한 타입 체크

---

## 🛠 기술 스택

### Frontend
- **React 18** - UI 라이브러리
- **TypeScript** - 타입 안전성
- **Vite** - 빌드 도구
- **Tailwind CSS** - 스타일링

### Backend (BaaS)
- **Supabase**
  - Authentication
  - PostgreSQL Database
  - Real-time subscriptions

### 인증
- **@supabase/supabase-js** - Supabase 클라이언트 SDK
- Email/Password
- OAuth 2.0 Providers:
  - Google
  - GitHub
  - Kakao

---

## 🚀 시작하기

### 1. 프로젝트 클론

```bash
git clone https://github.com/kimmjen/supabase-authentication.git
cd supabase-authentication/frontend
```

### 2. 의존성 설치

```bash
pnpm install
```

> Node.js 18+ 및 pnpm 필요

### 3. 환경 변수 설정

`.env` 파일 생성:

```bash
cp .env.example .env
```

`.env` 파일 편집:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

> Supabase 프로젝트 대시보드의 Settings → API에서 확인 가능

### 4. 개발 서버 실행

```bash
pnpm run dev
```

브라우저에서 http://localhost:5173/ 접속

---

## 🔑 OAuth 설정

소셜 로그인을 사용하려면 각 프로바이더별 추가 설정이 필요합니다.

### 지원하는 OAuth 프로바이더

#### 🔵 Google OAuth
1. [Google Cloud Console](https://console.cloud.google.com/)에서 OAuth 클라이언트 ID 생성
2. Supabase Dashboard에서 Google 프로바이더 활성화
3. 클라이언트 ID와 Secret 입력

📖 **[Google OAuth 설정 가이드](./OAUTH_SETUP.md)**

#### ⬛ GitHub OAuth
1. GitHub Developer Settings에서 OAuth App 생성
2. Supabase Dashboard에서 GitHub 프로바이더 활성화
3. 클라이언트 ID와 Secret 입력

📖 **[GitHub OAuth 설정 가이드](./GITHUB_OAUTH_SETUP.md)**

#### 🟨 Kakao OAuth
1. Kakao Developers에서 애플리케이션 생성
2. 카카오 로그인 활성화 및 Redirect URI 설정
3. Supabase Dashboard에서 Kakao 프로바이더 활성화
4. REST API 키 입력

📖 **[Kakao OAuth 설정 가이드](./KAKAO_OAUTH_SETUP.md)**

---

## 📁 프로젝트 구조

```
frontend/
├── src/
│   ├── components/           # React 컴포넌트
│   │   ├── LoginForm.tsx    # 로그인 폼
│   │   ├── SignUpForm.tsx   # 회원가입 폼
│   │   ├── UserProfile.tsx  # 사용자 프로필
│   │   ├── GoogleSignInButton.tsx  # Google OAuth 버튼
│   │   ├── GithubSignInButton.tsx  # GitHub OAuth 버튼
│   │   └── KakaoSignInButton.tsx   # Kakao OAuth 버튼
│   ├── context/             # React Context
│   │   └── AuthContext.tsx  # 인증 컨텍스트
│   ├── lib/                 # 라이브러리
│   │   └── supabase.ts      # Supabase 클라이언트
│   ├── types/               # TypeScript 타입
│   │   └── auth.ts          # 인증 관련 타입
│   ├── App.tsx              # 메인 앱
│   ├── App.css              # 스타일
│   └── main.tsx             # 진입점
├── .env                     # 환경 변수 (gitignore)
├── .env.example             # 환경 변수 템플릿
├── vite.config.ts           # Vite 설정
├── tsconfig.json            # TypeScript 설정
└── package.json
```

---

## 🔧 환경 변수

### 필수 환경 변수

| 변수명 | 설명 | 예시 |
|--------|------|------|
| `VITE_SUPABASE_URL` | Supabase 프로젝트 URL | `https://xxx.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | Supabase Anonymous Key | `eyJhbGci...` |

### 환경 변수 가져오는 방법

1. [Supabase Dashboard](https://supabase.com/dashboard) 접속
2. 프로젝트 선택
3. **Settings** → **API**
4. **Project URL**과 **anon/public** key 복사

---

## 🎨 주요 기능 사용법

### 회원가입

```typescript
import { useAuth } from '@/context/AuthContext'

function SignUpExample() {
  const { signUp } = useAuth()
  
  await signUp('user@example.com', 'password123')
}
```

### 로그인

```typescript
import { useAuth } from '@/context/AuthContext'

function LoginExample() {
  const { signIn } = useAuth()
  
  await signIn('user@example.com', 'password123')
}
```

### OAuth 로그인

```typescript
import { useAuth } from '@/context/AuthContext'

function OAuthLoginExample() {
  const { signInWithGoogle, signInWithGithub, signInWithKakao } = useAuth()
  
  // Google 로그인
  await signInWithGoogle()
  
  // GitHub 로그인
  await signInWithGithub()
  
  // Kakao 로그인
  await signInWithKakao()
}
```

### 사용자 상태 확인

```typescript
import { useAuth } from '@/context/AuthContext'

function UserStatusExample() {
  const { user, loading } = useAuth()
  
  if (loading) return <div>Loading...</div>
  if (user) return <div>Welcome {user.email}</div>
  return <div>Please sign in</div>
}
```

---

## 📚 추가 문서

### OAuth 설정 가이드
- [Google OAuth 설정](./OAUTH_SETUP.md) - Google OAuth 상세 설정
- [GitHub OAuth 설정](./GITHUB_OAUTH_SETUP.md) - GitHub OAuth 상세 설정  
- [Kakao OAuth 설정](./KAKAO_OAUTH_SETUP.md) - Kakao OAuth 상세 설정

### 기타 문서
- [Path Alias 설정](./frontend/README.md) - TypeScript path alias 가이드

---

## 🔐 보안 고려사항

- ✅ `.env` 파일은 절대 커밋하지 마세요
- ✅ `SUPABASE_SERVICE_KEY`는 서버에서만 사용하세요 (프론트엔드 절대 노출 금지)
- ✅ Supabase Row Level Security (RLS) 정책 설정 권장
- ✅ HTTPS 사용 (프로덕션)

---

## 🤝 기여

이슈와 PR은 언제나 환영합니다!

---

## 📄 라이선스

MIT License

---

## 👨‍💻 개발자

**kimmjen**
- GitHub: [@kimmjen](https://github.com/kimmjen)