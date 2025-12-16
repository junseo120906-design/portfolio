# 🎯 포트폴리오 완성 체크리스트

---

## ✅ 완료된 작업
- [x] React + Vite 프로젝트 생성
- [x] 모든 컴포넌트 구현 (Hero, About, Skills, Projects, Contact)
- [x] 반응형 디자인 & 애니메이션
- [x] 이미지 기능 추가
- [x] 개발 서버 실행

---

## 📝 지금부터 해야 할 일

### 🔴 1단계: 개인 정보 수정 (필수)

#### 📧 연락처 정보 수정
**파일**: `src/components/Contact.jsx` (14~27번째 줄)

수정할 내용:
```javascript
value: 'your.email@example.com',     // ← 본인 이메일로 변경
link: 'mailto:your.email@example.com' // ← 본인 이메일로 변경

value: 'linkedin.com/in/yourprofile', // ← 본인 LinkedIn 주소
link: 'https://linkedin.com/in/yourprofile' // ← 본인 LinkedIn 주소
```

#### 🔗 GitHub 링크 수정
**파일**: `src/components/Hero.jsx` (47번째 줄)

```javascript
href="https://github.com/junseo120906-design" // ← 본인 GitHub 주소 확인
```

---

### 🔴 2단계: 프로젝트 정보 교체 (필수)

**파일**: `src/components/Projects.jsx` (10~95번째 줄)

현재 **샘플 프로젝트 4개**를 **본인의 실제 프로젝트**로 교체하세요.

#### 필수 포함 사항:
1. **캡스톤 프로젝트** (type: 'Capstone Project')
2. **최소 1개 개인 프로젝트**
3. **클라우드플레어 웹앱**도 추가 가능

#### 각 프로젝트마다 작성할 내용:
- `title`: 프로젝트 이름
- `description`: 프로젝트 설명
- `tags`: 사용한 기술 스택
- `myRole`: 본인 역할
- `contribution`: 본인이 기여한 내용 (3가지)
- `problemSolving`: 
  - `problem`: 어떤 문제가 발생했는지
  - `approach`: 어떻게 접근했는지
  - `solution`: 어떻게 해결했는지
  - `result`: 결과가 어땠는지
- `github`: GitHub 저장소 주소
- `demo`: 배포된 사이트 주소 (클라우드플레어 등)

#### 예시 (클라우드플레어 웹앱 추가):
```javascript
{
  title: '내 웹앱 이름',
  type: 'Personal Project',
  description: '웹앱 설명',
  image: '/images/projects/my-webapp.png',
  imageAlt: '웹앱 스크린샷',
  emoji: '🌐',
  tags: ['React', 'Cloudflare', '기타'],
  myRole: 'Full Stack Developer',
  contribution: [
    '기여 내용 1',
    '기여 내용 2',
    '기여 내용 3'
  ],
  problemSolving: {
    problem: '발생한 문제',
    approach: '접근 방법',
    solution: '해결 방법',
    result: '최종 결과'
  },
  github: 'https://github.com/본인주소/프로젝트',
  demo: 'https://본인웹앱.pages.dev'
}
```

---

### 🟡 3단계: 이미지 추가 (선택사항, 하면 더 좋음)

#### 필요한 이미지:
1. **프로필 사진**: `public/images/profile.jpg` (500x500px)
2. **프로젝트 스크린샷**: `public/images/projects/` 폴더
   - `capstone.png`
   - `ai-learning.png`
   - `whiteboard.png`
   - `weather-app.png`
   - (또는 본인 프로젝트 이름으로)

#### 이미지 없어도 됨!
이미지 파일이 없으면 **이모지**가 자동으로 표시됩니다.

---

### 🔴 4단계: GitHub에 업로드 (필수)

#### 4-1. GitHub에서 새 저장소 만들기
1. https://github.com/new 접속
2. Repository name: `portfolio` (원하는 이름)
3. Public 선택
4. "Create repository" 클릭

#### 4-2. 로컬에서 Git 명령 실행
터미널에서 실행:
```bash
cd "c:\ParkJunseo portfolio"
git init
git add .
git commit -m "Initial commit: My portfolio website"
git remote add origin https://github.com/본인아이디/portfolio.git
git push -u origin main
```

만약 `main` 브랜치 에러가 나면:
```bash
git branch -M main
git push -u origin main
```

---

### 🔴 5단계: Vercel로 배포 (필수)

#### 5-1. Vercel 가입
1. https://vercel.com 접속
2. "Continue with GitHub" 클릭
3. 로그인

#### 5-2. 프로젝트 배포
1. "Add New..." → "Project" 클릭
2. GitHub 저장소 목록에서 `portfolio` 선택
3. "Import" 클릭
4. 설정 그대로 두고 "Deploy" 클릭
5. **2-3분 대기**
6. 완료! 주소 받음 (예: `https://your-portfolio.vercel.app`)

---

## 🎉 완성 후 할 일

### ✅ 확인 사항
- [ ] 모든 링크가 제대로 작동하는지 확인
- [ ] 모바일에서도 잘 보이는지 확인
- [ ] 이메일 주소가 정확한지 확인

### 📢 공유하기
- 배포된 주소를 이력서에 추가
- README.md에 배포 주소 추가
- SNS에 공유

---

## 💡 참고 문서

- **배포가이드.md**: GitHub & 배포 상세 설명
- **이미지추가가이드.md**: 이미지 추가 방법
- **public/images/README.md**: 이미지 파일 위치 안내

---

## ❓ 도움이 필요하면

막히는 부분이 있으면 언제든 물어보세요!
- "이메일 어디서 바꿔?"
- "프로젝트 어떻게 추가해?"
- "GitHub 푸시 에러 났어"
- 등등...
