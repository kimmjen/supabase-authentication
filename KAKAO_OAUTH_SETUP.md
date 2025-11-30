# Kakao OAuth 설정 가이드

Kakao OAuth 로그인을 설정하는 방법입니다.

## 1. Kakao Developers 애플리케이션 생성

### 1.1 Kakao Developers 접속

1. [Kakao Developers](https://developers.kakao.com/) 접속
2. Kakao 계정으로 로그인
3. 상단 **내 애플리케이션** 클릭
4. **애플리케이션 추가하기** 클릭

### 1.2 앱 정보 입력

```
앱 이름: Supabase Authentication (또는 원하는 이름)
사업자명: 개인 (또는 회사명)
```

**저장** 클릭

---

## 2. 카카오 로그인 활성화

### 2.1 플랫폼 설정

1. 생성한 앱 선택
2. 좌측 **플랫폼** 메뉴 클릭
3. **Web 플랫폼 등록** 클릭
4. 사이트 도메인 입력:
   ```
   http://localhost:5173
   ```
5. **저장** 클릭

### 2.2 카카오 로그인 설정

1. 좌측 **카카오 로그인** 메뉴 클릭
2. **활성화 설정** → **ON** 으로 변경
3. **Redirect URI** 등록:
   ```
   https://gzrehbcwsykaaftovrbl.supabase.co/auth/v1/callback
   ```
4. **저장** 클릭

### 2.3 동의항목 설정

1. 좌측 **카카오 로그인** → **동의항목** 클릭
2. **profile_nickname** (선택 동의)
3. **account_email** (선택 동의)

> 필수 동의로 설정하려면 비즈니스 인증 필요

---

## 3. REST API 키 확인

1. 좌측 **앱 설정** → **앱 키** 클릭
2. **REST API 키** 복사

---

## 4. Supabase Dashboard 설정

### 4.1 Kakao Provider 활성화

1. [Supabase Dashboard](https://supabase.com/dashboard) → 프로젝트 선택
2. **Authentication** → **Providers**
3. **Kakao** 찾기 → **Enable** 활성화

### 4.2 인증 정보 입력

```
Client ID: [REST API 키]
Client Secret: [비워두기 - Kakao는 필요없음]
```

> **중요**: Kakao는 Client Secret이 필요 없습니다. REST API 키만 Client ID에 입력하세요.

4. **Save** 클릭

---

## 5. 테스트

1. http://localhost:5173/ 접속
2. **Continue with Kakao** 버튼 클릭
3. 카카오 계정 로그인 및 동의
4. 자동 로그인 확인

---

## ⚠️ 주의사항

### 비즈니스 인증 없는 경우

```
사용자 제한: 팀원만 로그인 가능
제한 해제: 비즈니스 인증 필요
```

**팀원 추가 방법**:
1. Kakao Developers → 앱 선택
2. **앱 설정** → **사용자 관리**
3. 테스트할 카카오 계정 추가

### 프로덕션 배포

프로덕션 환경에서 사용하려면:
1. **비즈니스 인증** 필수
2. 사업자등록증 제출
3. 심사 완료 (1-2일 소요)

---

## 🔗 추가 리소스

- [Kakao Developers 가이드](https://developers.kakao.com/docs/latest/ko/kakaologin/common)
- [Supabase Kakao Auth Guide](https://supabase.com/docs/guides/auth/social-login/auth-kakao)

---

## 💡 팁

- 개발/테스트 단계에서는 비즈니스 인증 없이 팀원 추가로 테스트 가능
- Kakao Business Channel 연동으로 마케팅 활용 가능
- 카카오 프로필 정보(닉네임, 프로필 이미지) 활용 가능
