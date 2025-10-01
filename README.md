# IEI 원격재활 플랫폼 Frontend

AI 기반 맞춤형 원격재활 서비스를 제공하는 React 기반 웹 애플리케이션입니다.

## 🚀 주요 기능

### 회원 관리 (이우성)
- 회원가입 / 로그인 (JWT 인증)
- 물리치료사 등록 (프로필 + 자격증 이미지 업로드)
- 아이디/비밀번호 찾기
- 마이페이지 (예약 히스토리, 프로필 관리, 회원 탈퇴)
- 관리자 페이지 (환자/물리치료사 매칭)
- 회의록 작성

### 운동 프로그램 (유기남)
- AI 분석 운동루틴 추천
- 텍스트 + 영상 API (영상 완료 여부 확인)
- 방문일정 체크 (주단위 체크)
- 회원관리 (예약한 회원 확인, 진행 기록)
- 채팅으로 방문 일정 변경 및 1:1 문의

### 캘린더 (나미리 - 팀장)
- 달력 API 연동
- 원격재활 및 방문 일정 캘린더 표기
- 물리치료사 일정 등록, 수정, 삭제
- 환자 원격재활 일정 수정 (일주일 내)
- 일별 상세보기 (원격재활 영상 페이지 이동, 완료 표기)

### 통계 및 분석 (김동희)
- 후기 작성 (코멘트/추천 기능)
- 관리자 페이지 (물리치료사 등록 승인, 환자 매칭)
- 통계/분석 API
  - 관리자 대시보드 (예약 현황, 진행 중 루틴 요약)
  - 환자 대시보드 (개별 일정 진행률)
  - 시스템 모니터링
- 메인페이지 (추천 수 상위 n개 노출)
- 공지사항 게시판

## 🛠 기술 스택

- **Frontend**: React 19.1.1, JavaScript (JSX)
- **Styling**: Tailwind CSS 3.3.0
- **Routing**: React Router DOM 6.8.1
- **HTTP Client**: Axios 1.6.0
- **State Management**: React Context API
- **Build Tool**: Create React App
- **Package Manager**: npm

## 📁 프로젝트 구조

```
src/
├── components/           # 재사용 가능한 컴포넌트
│   ├── common/          # 공통 컴포넌트 (헤더, 푸터, 로딩 등)
│   ├── member/          # 회원 관련 컴포넌트
│   ├── admin/           # 관리자 페이지 컴포넌트
│   ├── calendar/        # 캘린더 관련 컴포넌트
│   ├── program/         # 운동 프로그램 컴포넌트
│   ├── review/          # 후기 관련 컴포넌트
│   ├── notice/          # 공지사항 컴포넌트
│   └── stats/           # 통계/분석 컴포넌트
├── pages/               # 라우팅되는 주요 페이지
├── hooks/               # 커스텀 훅
├── context/             # 전역 상태 관리 (AuthContext 등)
├── services/            # API 호출 서비스
├── utils/               # 유틸리티 함수
├── routes/              # 라우팅 설정
└── assets/              # 정적 리소스
```

## 🚀 시작하기

### 필수 요구사항
- Node.js 16.0.0 이상
- npm 8.0.0 이상

### 설치 및 실행

1. **의존성 설치**
```bash
npm install
```

2. **환경 변수 설정**
`.env` 파일을 생성하고 다음 변수들을 설정하세요:
```env
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_JWT_SECRET=your-jwt-secret-key
REACT_APP_ENV=development
```

3. **개발 서버 실행**
```bash
npm start
```

4. **브라우저에서 확인**
[http://localhost:3000](http://localhost:3000)에서 애플리케이션을 확인할 수 있습니다.

### 빌드

```bash
npm run build
```

### 테스트

```bash
npm test
```

## 🔧 개발 가이드

### 컴포넌트 작성 규칙
- 모든 컴포넌트는 JSX로 작성
- Tailwind CSS 클래스 사용
- `cn` 유틸리티 함수로 조건부 클래스 결합
- Props 타입은 JSDoc으로 문서화

### API 서비스 사용
```javascript
import { memberService } from '../services/memberService';

// 사용 예시
const user = await memberService.getProfile();
```

### 상태 관리
```javascript
import { useAuth } from '../context/AuthContext';

// 인증 상태 사용
const { user, isAuthenticated, login, logout } = useAuth();
```

## 🌐 백엔드 연동

백엔드 API는 `../iei` 폴더에 위치하며, 다음 도메인별로 연동됩니다:

- **Member**: 회원 관리, 인증
- **Admin**: 관리자 기능, 승인
- **Calendar**: 일정 관리
- **Program**: 운동 프로그램
- **Review**: 후기 관리
- **Notice**: 공지사항
- **Stats**: 통계 및 분석

## 📝 주요 기능별 구현 상태

- ✅ 기본 프로젝트 구조 설정
- ✅ 라우팅 및 인증 시스템
- ✅ 공통 컴포넌트 (헤더, 푸터, 로딩)
- ✅ API 서비스 레이어
- ✅ 메인 페이지 및 기본 페이지들
- 🔄 도메인별 상세 컴포넌트 구현 중
- ⏳ 백엔드 API 연동
- ⏳ 실시간 기능 (채팅, 알림)

## 🤝 기여하기

1. 이 저장소를 포크합니다
2. 기능 브랜치를 생성합니다 (`git checkout -b feature/AmazingFeature`)
3. 변경사항을 커밋합니다 (`git commit -m 'Add some AmazingFeature'`)
4. 브랜치에 푸시합니다 (`git push origin feature/AmazingFeature`)
5. Pull Request를 생성합니다

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.