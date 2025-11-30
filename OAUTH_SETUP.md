# Google OAuth 설정 가이드

이 문서는 Supabase 프로젝트에 Google OAuth 로그인을 설정하는 방법을 설명합니다.

## 📋 목차

1. [Google Cloud Console 설정](#1-google-cloud-console-설정)
2. [Supabase Dashboard 설정](#2-supabase-dashboard-설정)
3. [테스트](#3-테스트)
4. [문제 해결](#4-문제-해결)

---

## 1. Google Cloud Console 설정

### 1.1 프로젝트 생성/선택

1. [Google Cloud Console](https://console.cloud.google.com/) 접속
2. 상단의 프로젝트 선택 드롭다운 클릭
3. 기존 프로젝트 선택 또는 **새 프로젝트** 생성

### 1.2 OAuth 동의 화면 구성

1. 좌측 메뉴: **APIs & Services** → **OAuth consent screen**
2. User Type 선택:
   - **External** (외부 사용자용) ✅ 추천
   - Internal (Google Workspace 조직 내부용)
3. **Create** 클릭
4. 앱 정보 입력:
   ```
   앱 이름: [앱 이름 입력]
   사용자 지원 이메일: [본인 이메일]
   앱 로고: (선택사항)
   앱 도메인: (선택사항)
   개발자 연락처 정보: [본인 이메일]
   ```
5. **Save and Continue** 클릭
6. Scopes 단계: 기본값 유지, **Save and Continue**
7. Test users 단계: (선택사항) 테스트할 Google 계정 추가
8. **Back to Dashboard** 클릭

### 1.3 OAuth 클라이언트 ID 생성

1. 좌측 메뉴: **APIs & Services** → **Credentials**
2. **+ Create Credentials** → **OAuth client ID** 클릭
3. 애플리케이션 유형: **Web application** 선택
4. 이름: 원하는 이름 입력 (예: "Supabase Auth")
5. **승인된 JavaScript 원본** 추가:
   ```
   http://localhost:5173
   https://YOUR_PROJECT_REF.supabase.co
   ```
6. **승인된 리디렉션 URI** 추가 (중요! ⭐):
   ```
   https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback
   ```
7. **Create** 클릭
8. **클라이언트 ID**와 **클라이언트 보안 비밀번호** 복사 및 저장

> ⚠️ **중요**: 2025년 6월부터 대화상자를 닫으면 클라이언트 보안 비밀번호를 다시 볼 수 없습니다. 안전하게 보관하세요!

---

## 2. Supabase Dashboard 설정

### 2.1 Google Provider 활성화

1. [Supabase Dashboard](https://supabase.com/dashboard) 접속
2. 프로젝트 선택
3. 좌측 메뉴: **Authentication** → **Providers**
4. **Google** 프로바이더 찾기
5. **Enable** 토글 켜기

### 2.2 OAuth 정보 입력

1. **Client ID** 필드에 Google Cloud Console에서 복사한 클라이언트 ID 입력
   ```
   예: 123456789012-abcdefghijklmnopqrstuvwxyz123456.apps.googleusercontent.com
   ```

2. **Client Secret** 필드에 Google Cloud Console에서 복사한 클라이언트 보안 비밀번호 입력
   ```
   예: GOCSPX-xxxxxxxxxxxxxxxxxxxxxxxx
   ```

3. **Callback URL** 확인 (자동 생성됨):
   ```
   https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback
   ```

4. **Save** 클릭

### 2.3 추가 설정 (선택사항)

- **Skip nonce checks**: 보안상 권장하지 않음
- **Allow users without an email**: 필요시 활성화

---

## 3. 테스트

### 3.1 로컬 개발 환경 테스트

1. 개발 서버 실행:
   ```bash
   cd frontend
   pnpm run dev
   ```

2. 브라우저에서 http://localhost:5173/ 접속

3. **Continue with Google** 버튼 클릭

4. Google 계정 선택 및 권한 승인

5. 자동으로 로그인되는지 확인

### 3.2 확인 사항

- ✅ Google 계정으로 로그인 성공
- ✅ 사용자 프로필 페이지 표시
- ✅ 이메일과 User ID 표시
- ✅ Sign Out 버튼 작동
- ✅ 페이지 새로고침 후에도 로그인 유지

---

## 4. 문제 해결

### 4.1 "redirect_uri_mismatch" 오류

**원인**: Google Cloud Console의 승인된 리디렉션 URI가 일치하지 않음

**해결**: 
1. Google Cloud Console → Credentials 확인
2. 리디렉션 URI가 정확히 일치하는지 확인:
   ```
   https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback
   ```
3. 변경 후 5분~몇 시간 대기 (Google 설정 반영 시간)

### 4.2 "Access blocked: This app's request is invalid"

**원인**: OAuth 동의 화면이 제대로 설정되지 않음

**해결**:
1. Google Cloud Console → OAuth consent screen
2. 필수 정보가 모두 입력되었는지 확인
3. 앱 상태가 "Testing" 또는 "In production"인지 확인

### 4.3 로그인 후 redirect가 안됨

**원인**: Supabase 설정의 Redirect URL 문제

**해결**:
1. Supabase Dashboard → Authentication → URL Configuration
2. Site URL 확인:
   ```
   http://localhost:5173
   ```
3. Redirect URLs 추가:
   ```
   http://localhost:5173/**
   ```

### 4.4 "100명 사용자 제한" 메시지

**원인**: OAuth 동의 화면이 확인(verify)되지 않음

**해결**:
- 개발/테스트 단계: 무시해도 됨 (테스트 사용자 추가 가능)
- 프로덕션 배포: Google OAuth 앱 확인 신청 (며칠 소요)

### 4.5 설정 후에도 작동하지 않음

**대기 시간**: Google에서 설정이 적용되는 데 **5분~몇 시간** 소요될 수 있습니다.

---

## 📚 추가 리소스

- [Google OAuth 2.0 공식 문서](https://developers.google.com/identity/protocols/oauth2)
- [Supabase Google OAuth 가이드](https://supabase.com/docs/guides/auth/social-login/auth-google)
- [OAuth 2.0 보안 Best Practices](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-security-topics)

---

## ✅ 설정 완료 체크리스트

- [ ] Google Cloud Console 프로젝트 생성
- [ ] OAuth 동의 화면 구성
- [ ] OAuth 클라이언트 ID 생성
- [ ] 클라이언트 ID & Secret 복사
- [ ] Supabase에서 Google 프로바이더 활성화
- [ ] 클라이언트 정보 입력 및 저장
- [ ] 로컬 환경에서 로그인 테스트
- [ ] Sign Out 테스트
- [ ] 세션 지속성 테스트

모든 항목을 완료하셨다면 설정이 완료되었습니다! 🎉
