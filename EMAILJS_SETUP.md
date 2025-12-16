# EmailJS 설정 가이드

포트폴리오 연락 폼이 실제로 이메일을 받을 수 있도록 EmailJS를 설정하는 방법입니다.

## 1. EmailJS 계정 생성

1. [EmailJS 웹사이트](https://www.emailjs.com/)에 접속
2. 무료 계정 가입 (월 200개 이메일 무료)
3. 이메일 인증 완료

## 2. 이메일 서비스 연결

1. Dashboard → **Email Services** 클릭
2. **Add New Service** 클릭
3. **Gmail** 또는 **Naver** 선택
4. 본인 이메일 계정 연결
5. **Service ID** 복사 (예: `service_abc123`)

## 3. 이메일 템플릿 생성

1. Dashboard → **Email Templates** 클릭
2. **Create New Template** 클릭
3. 템플릿 내용 설정:

```
Subject: 포트폴리오 문의 - {{user_name}}님으로부터

From Name: {{user_name}}
From Email: {{user_email}}

Message:
{{message}}

---
보낸 사람: {{user_name}} ({{user_email}})
```

4. **Save** 후 **Template ID** 복사 (예: `template_xyz789`)

## 4. Public Key 확인

1. Dashboard → **Account** → **General**
2. **Public Key** 복사 (예: `abcdefghijk12345`)

## 5. 코드에 키 적용

`src/components/Contact.jsx` 파일에서 다음 부분을 수정:

```javascript
// 21-24번째 줄
const serviceId = 'YOUR_SERVICE_ID'     // → 실제 Service ID로 변경
const templateId = 'YOUR_TEMPLATE_ID'   // → 실제 Template ID로 변경
const publicKey = 'YOUR_PUBLIC_KEY'     // → 실제 Public Key로 변경
```

## 6. 테스트

1. 개발 서버 재시작: `npm run dev`
2. Contact 섹션에서 테스트 메시지 전송
3. 본인 이메일(`junseopark12@naver.com`)에서 메일 확인

## 보안 팁

- Public Key는 공개되어도 안전합니다
- 실제 이메일 비밀번호는 EmailJS가 안전하게 관리합니다
- 배포 후에도 동일하게 작동합니다

## 문제 해결

- **이메일이 안 옴**: EmailJS Dashboard에서 이메일 전송 로그 확인
- **연결 오류**: Service ID, Template ID, Public Key 재확인
- **스팸함 확인**: 처음에는 스팸함에 도착할 수 있습니다
