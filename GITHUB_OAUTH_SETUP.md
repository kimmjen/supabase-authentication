# GitHub OAuth 설정 가이드

GitHub OAuth 로그인을 설정하는 방법입니다.

## 1. GitHub OAuth App 생성

### 1.1 GitHub Settings 접속

1. GitHub 로그인
2. 우측 상단 프로필 클릭 → **Settings**
3. 좌측 메뉴 맨 아래 **Developer settings** 클릭
4. **OAuth Apps** 클릭
5. **New OAuth App** 버튼 클릭

### 1.2 OAuth App 정보 입력

```
Application name: Supabase Authentication (또는 원하는 이름)
Homepage URL: http://localhost:5173
Authorization callback URL: https://gzrehbcwsykaaftovrbl.supabase.co/auth/v1/callback
```

### 1.3 Credentials 복사

1. **Register application** 클릭
2. **Client ID** 복사
3. **Generate a new client secret** 클릭
4. **Client Secret** 복사 (한 번만 표시됨!)

---

## 2. Supabase Dashboard 설정

1. [Supabase Dashboard](https://supabase.com/dashboard) → 프로젝트 선택
2. **Authentication** → **Providers**
3. **GitHub** 찾기 → **Enable** 활성화
4. **Client ID** 입력
5. **Client Secret** 입력
6. **Save** 클릭

---

## 3. 테스트

1. http://localhost:5173/ 접속
2. **Continue with GitHub** 버튼 클릭
3. GitHub 권한 승인
4. 자동 로그인 확인

---

## 📝 참고사항

- **Public vs Private**: OAuth App은 Public repository에서만 작동하지 않습니다. 어디서나 사용 가능합니다.
- **Organization**: Organization 계정으로도 OAuth App 생성 가능합니다.
- **Scopes**: Supabase는 기본적으로 `user:email` scope만 요청합니다.

---

## 🔗 추가 리소스

- [GitHub OAuth Apps Documentation](https://docs.github.com/en/developers/apps/building-oauth-apps)
- [Supabase GitHub Auth Guide](https://supabase.com/docs/guides/auth/social-login/auth-github)
