# Shop

사용자가 상품 목록을 검색하고, 원하는 상품을 장바구니에 담는 간단한 쇼핑 페이지 구현

## 설치 및 실행 방법
```
# 저장소 클론
git clone https://github.com/username/project.git
cd project

# 의존성 설치
npm install

# 앱 실행
npm run build
npm run start
```

## 사용한 외부 라이브러리

- **Next.js (버전 15.5.6)**  
  복잡한 서버 사이드 렌더링(SSR)과 정적 사이트 생성(SSG)을 쉽게 처리하고 최신 웹 기능과 Turbopack을 통한 빠른 개발 환경 제공하여 사용.

- **React (버전 19.1.0) 및 React DOM (버전 19.1.0)**  
  컴포넌트 기반 UI 설계와 생태계가 탄탄하며 대규모 애플리케이션 구축에 적합한 라이브러리이기에 사용.

- **Redux (버전 5.0.1) 및 @reduxjs/toolkit (버전 2.9.2), react-redux (버전 9.2.0)**  
  전역 상태를 체계적이고 효율적으로 관리할 수 있으며 Redux Toolkit 사용으로 코드 간결화와 비동기 처리 편의성이 높아 프로젝트 복잡성을 줄일수 있어 사용.

- **@mui/material (버전 7.3.4) 및 @mui/icons-material (버전 7.3.4)**  
  다양한 컴포넌트를 제공하여 고품질 UI 제공이 가능하며 개발 속도를 높일 수 있어 사용.

- **jest (버전 30.2.0)**  
  JavaScript 테스트 러너로, Next.js 기반 프로젝트에서 유닛 테스트와 스냅샷 테스트를 효율적으로 수행할 수 있어 선택됨.

- **개발용 라이브러리**  
  - ESLint (코드 품질 검사)  
  - Tailwind CSS, PostCSS, Autoprefixer (스타일 작성 및 브라우저 호환)  
  프로젝트 전반의 스타일 통일성과 일관성을 쉽게 유지할 수 있으며 반응형 디자인이 가능하여 사용
  - TypeScript (정적 타입 지원 및 코드 안정성)

## 주요 기능
- 상품 목록 및 검색
- 장바구니
- 최근 둘러본 상품
- 재고 상태 표시 및 담기 제한 기능

## 프로젝트 구조

- `app/` :  Next.js 앱 라우터 기반의 페이지 및 경로 정의 폴더
- `components/` : 공통 UI 컴포넌트  
- `hooks/` : 재사용하는 커스텀 훅  
- `jest/` : 유닛 테스트  
- `providers/` : 전역 상태 및 컨텍스트 Provider 컴포넌트  
- `layouts/` : 페이지별 레이아웃 컴포넌트 분리 관리 
- `redux/` : Redux slice, store 등 상태관리 코드 
- `types/` : 프로젝트 전역 TypeScript 타입 정의 
- `utils/` : 유틸리티 및 헬퍼 함수



