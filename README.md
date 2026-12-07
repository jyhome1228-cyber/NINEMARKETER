# NINEMARKETER
제품 자료에서 마케팅 기획과 편집 가능한 커머스 디자인까지.

## 목표
NINEWORKS 내부 실무용 AI 디자인 워크스페이스에서 시작하여 SaaS로 확장한다.
핵심 검증: 자료 입력 → 근거가 연결된 상품 분석 → 상세페이지 생성 → Figma 편집 가능한 레이어 가져오기.

## 기능
- Smart Brief: 비정형 문서, 이미지, 텍스트 분석 및 출처 연결
- Product Intelligence: 상품 정보, 타깃, USP, 누락 및 충돌 검토
- Hook Generator: 후킹 및 카피, 판매 전략
- Pricing Studio: 정수 기반 가격·옵션·단가·절약 금액 계산
- Thumbnail Studio: 채널별 규격과 정책에 따른 썸네일
- Instagram Campaign Studio: 캠페인 기획, 오픈·이벤트·가격·제품 소개 피드 시리즈
- Detail Studio: 섹션 단위 상세페이지 기획·생성
- Image Library: 사용자 제공 원본 이미지 등록·선택·배치 (AI 이미지 생성 제외)
- Template Library: 디자인 프리셋, 기존 작업물 재활용
- Figma Connect: JSON 기반 프레임, 텍스트, 벡터, 이미지 레이어 생성

## 개발 원칙
- AI는 자료 분석과 기획을 담당하고 레이아웃은 규칙 기반으로 구현한다.
- 확인되지 않은 효능, 인증, 판매량, 가격은 생성하지 않는다.
- 제품 패키지와 로고를 변형하지 않는다.
- 상세페이지 기본 가로 1000px, 사용자 변경 가능.
- 디자인 데이터는 버전이 지정된 공통 스키마로 관리한다.
- API 키와 클라이언트 원본 자료를 공개 저장소에 커밋하지 않는다.
- 외부 AI 호출 전 자료 처리 및 권한 정책을 적용한다.
- 미구현 기능을 실제 작동하는 것처럼 표시하지 않는다.

## 기술 구성 (제안)
Next.js / TypeScript / Firebase / 서버 측 AI API / JSON design schema / Figma Plugin API.
배포 및 모델, 라이브러리 버전은 프로토타입 검증 후 확정한다.

## Roadmap
- [x] P01 프로젝트 초기화
- [x] P02 디자인 시스템
- [x] P03 랜딩페이지
- [x] P04 대시보드 및 프로젝트 관리
- [x] P05 Firebase 연동
- [x] P06 통합 자료 업로드
- [x] P07 문서 및 이미지 분석
- [x] P08 상품 데이터 구조화
- [x] P09 누락 및 충돌 검증
- [x] P10 마케팅 전략 및 후킹
- [x] P11 가격 및 옵션 계산
- [x] P12 캠페인 데이터 및 디자인 토큰
- [x] P13 스타일 및 인스타 피드 프리셋
- [x] P14 썸네일 및 피드 레이아웃
- [x] P15 상세페이지 기획
- [x] P16 상세페이지 모듈
- [x] P17 자동 레이아웃 및 줄바꿈
- [x] P18 제공 이미지 업로드 및 원본 배치
- [x] P19 이미지 라이브러리 및 배치 UX 개선 (AI 이미지 생성 제외)
- [x] P20 웹 편집기
- [x] P21 섹션별 재생성
- [x] P22 저장 및 버전 관리
- [x] P23 PNG/JPG/PDF 출력
- [x] P24 Figma 플러그인
- [x] P25 편집 가능 레이어 생성
- [x] P26 기존 Figma 템플릿 활용
- [x] P27 API 비용 관리
- [x] P28 관리자 및 보안 (코드 반영, 운영 검증 대기)
- [ ] P29 실무 테스트 및 QA
- [ ] P30 베타 공개

현재 상태: P01–P29 주요 코드 반영. 최신 CI #73에서 19종 회귀 테스트, 빌드, Chromium SVG 및 반응형 검증 통과. Firebase 운영 연결, 디자인 프로그램 호환성, 배포는 미검증. 프로젝트 관리 및 브라우저 로컬 저장 추가. Firebase 인증 및 Firestore 연동 코드 추가. 첨부 파일 업로드 및 삭제 코드 추가 (Firebase 설정 필요). 랜딩페이지와 자유 텍스트 입력 화면 추가. 배포 미검증. /design-system 공통 UI 샘플 추가.

## 로컬 실행
Node.js 22 이상에서 `npm install`, `npm run dev` 실행. AI 텍스트/PDF/이미지 분석 코드 추가 (실제 API 검증 필요). Office 문서 분석은 미구현. 첨부 파일 업로드는 Firebase 설정 후 이용 가능.

Firebase 설정: [docs/firebase.md](docs/firebase.md). 환경변수는 apps/web/.env.local에 설정.

자료 업로드: [docs/uploads.md](docs/uploads.md).

AI 분석 설정: [docs/analysis.md](docs/analysis.md).

상품 정보 정리: [docs/product-data.md](docs/product-data.md).

제작 전 정보 검증: [docs/product-checks.md](docs/product-checks.md).

인스타 캠페인 명세: [docs/instagram-campaign.md](docs/instagram-campaign.md). P10은 기획 초안 및 JSON 다운로드 코드이며 디자인 생성과 실서버 검증은 대기.

가격 및 구성 계산: [docs/pricing.md](docs/pricing.md). 비교 기준가 확인 후 할인율 계산, 배송비 별도 반영.

캠페인 데이터 및 디자인 토큰: [docs/campaign-tokens.md](docs/campaign-tokens.md).

스타일 및 인스타 피드 프리셋: [docs/feed-presets.md](docs/feed-presets.md). 6개 스타일, 18개 레이아웃 정의 및 도식 미리보기.

피드 및 썸네일 디자인 엔진: [docs/feed-engine.md](docs/feed-engine.md). 원본 이미지 직접 선택, 레이어 미리보기 및 JSON 출력 코드. 실제 빌드 및 Figma 가져오기 미검증.

상세페이지 스토리텔링: [docs/detail-plan.md](docs/detail-plan.md). AI 및 원본 기획, 섹션 편집, 저장 및 JSON 출력 코드. 실제 디자인 렌더링은 P16.

상세페이지 디자인 모듈: [docs/detail-engine.md](docs/detail-engine.md). 14개 모듈, 28개 조합, 가변 높이 레이아웃 및 JSON 출력 코드. 빌드 및 실제 렌더링 검증 대기.

이미지 제작 범위 변경: 사용자 제공 이미지의 등록·선택·배치만 지원. AI 이미지 생성 및 자동 사진 변형은 개발 대상에서 제외. 등록 이미지 재사용은 Firebase 설정 및 Storage 규칙 배포 후 검증 필요. 직접 선택한 파일은 임시 미리보기용.

P19 이미지 라이브러리: 파일명 검색, 유형 필터, 지연 로딩 썸네일, 직접 선택, 일괄 업로드, 섹션별 배치 코드. 원본 파일 유지. 선택 매핑 영구 저장은 후속 단계. 빌드 및 Firebase 실테스트 대기.

웹 디자인 편집기: [docs/web-editor.md](docs/web-editor.md). 속성 기반 레이어 편집 및 실행 취소, 수정 JSON 출력 코드. 빌드/브라우저 검증 대기.

선택 영역 디벨롭: [docs/section-refinement.md](docs/section-refinement.md). 카피 수정안 및 선택 섹션 레이아웃 비교·적용 코드. 실 API 및 빌드 검증 대기.

디자인 버전 저장: [docs/design-versions.md](docs/design-versions.md). 명시적 저장, 시안 복원, 등록 원본 이미지 참조, 최종 시안 라벨. Firebase 규칙 배포 및 빌드 테스트 필요.

디자인 출력: [docs/design-export.md](docs/design-export.md). PNG/JPG, 1×/2×, 상세페이지 분할, 이미지 기반 PDF 출력 코드. 실제 빌드와 브라우저/PDF 뷰어 검증 필요.

Figma 개발 플러그인: [docs/figma-import.md](docs/figma-import.md). 원본 이미지 포함 전송 패키지 및 초기 레이어 가져오기 코드. 실제 Figma 개발 플러그인 ID 등록 및 설치·실행 검증 필요.

P25: Figma 텍스트 부분 강조, 서체 대체, 텍스트 높이 검토, 레이어 ID 및 실패 시 생성 노드 정리 코드. 실제 플러그인 실행 미검증. SVG 및 부분 강조 래스터 출력은 미지원.

기존 Figma 템플릿 활용: [docs/figma-templates.md](docs/figma-templates.md). 프레임 등록, 역할 지정, 전송 파일 기반 복제 및 교체 코드. 중앙 템플릿 라이브러리와 실제 플러그인 실행 검증은 남아 있음.

AI 사용량 관리: [docs/ai-usage.md](docs/ai-usage.md). 4개 API 통합 계량 및 호출 한도, 중복 방지, 프로젝트별 사용량과 설정 단가 기준 추정 비용. 실제 청구 검증 및 빌드 대기.

## Local-first roadmap
외부 생성형 AI 없이 기본 제작 기능을 사용하는 브레이머형 구조로 전환합니다. 기존 디자인 엔진은 유지합니다.
- [x] R01 로컬 규칙 엔진 및 기본 제작 경로 전환
- [x] R02 상품 및 산업 분류 데이터베이스
- [x] R03 소비자 구매 목적 분석
- [x] R04 USP 추출
- [x] R05 후킹 카피 패턴
- [x] R06 문장 조합 엔진
- [x] R07 카피 품질 검증
- [x] R08 상세페이지 스토리텔링
- [x] R09 마케팅 콘텐츠 자동 구성
- [ ] R10 통합 및 QA

[로컬 엔진 명세](docs/local-engine.md). 레거시 외부 AI API는 AI_EXTERNAL_ENABLED=true 설정 전까지 차단하며 기본 UI는 외부 호출을 사용하지 않습니다. R01은 항목명 기반 추출과 초기 카피 패턴이며 PDF/이미지 내용 분석 및 창의적 자유 문장 생성은 미지원. 실제 빌드 미검증.

R02: [산업 분류 명세](docs/industry-taxonomy.md). 10개 산업, 100개 상품 유형, 별칭 기반 분류 및 산업별 기획 체크리스트. 실제 실행 검증 대기.

R03: [구매 목적 규칙](docs/purchase-purpose.md). 10개 구매 목적, 100개 키워드 연결 규칙, 확정 상품 정보 기반 후보 정렬 및 마케팅 전략 연결. 조사 데이터가 아닌 편집 기획 가설이며 실제 실행 검증 대기.

R04: [핵심 소구점 추출 명세](docs/selling-points.md). 확인된 상품 특성의 구체성·구매 목적·근거 연결 기반 정렬과 검토 대상 분리, 후킹 및 상세페이지 메인 연결. 빌드 및 실행 검증 대기.

R05: [후킹 패턴 명세](docs/hook-patterns.md). 10개 유형, 50개 제목 구조와 20개 서브카피 구조의 1,000개 조합, 근거·길이·유형별 후보 선별. 독립적인 1,000개 문장이나 실증된 전환율 데이터는 아님. 행사 패턴 자동 사용은 후속 단계. 빌드 미검증.

## SVG-first roadmap
기본 산출물은 SVG로 전환하고 외부 AI 및 Figma 플러그인 없이 사용하는 제작 경로를 우선합니다. 기존 PNG/JPG/PDF 및 선택적 Figma 플러그인은 유지합니다.
- [x] S01 SVG 출력 엔진 및 기본 다운로드 UI
- [x] S02 텍스트·서체·부분 강조 및 아웃라인 검토
- [x] S03 원본 이미지 내장 호환성 및 최적화
- [x] S04 전체·섹션별·선택 영역 출력
- [x] S05 일괄 ZIP 다운로드
- [x] S06 SVG 클립보드 복사
- [ ] S07 Figma·Illustrator 호환성 검증
- [x] R06 이후 카피 엔진 고도화 재개

[SVG 출력 명세](docs/svg-export.md). S01은 텍스트 유지형 전체 디자인 출력 코드 및 기초 이미지 내장을 포함합니다. 실제 빌드 및 앱 호환성 미검증.

S02: SVG 및 래스터 출력 공통 스타일 텍스트 측정, 부분 강조, 줄바꿈, 정렬, 행간, 취소선 코드 반영. 아웃라인은 폰트 파일 및 사용권 검토 전까지 미지원. Figma/Illustrator 및 빌드 검증 대기.

S03: 원본 이미지 형식 검증·비율 배치·중복 참조 및 호환 우선/용량 최적화 출력 모드 코드 반영. WebP는 최적화 모드에서만 지원. 원본 재압축 없음. 실제 앱 호환성 검증 대기.

S04: 전체 디자인, 상세페이지 최상위 섹션별, 선택 레이어 SVG 출력 코드 반영. 독립 좌표 및 사용 이미지 참조 유지, 순번 파일명. 선택 영역은 배경 및 형제 레이어를 제외한 레이어 단위 출력이며 임의 사각형 크롭은 미지원. 실제 빌드 및 앱 검증 대기.

S05: 브라우저 자체 ZIP32 묶음 다운로드, UTF-8 파일명·CRC32, 자동/ZIP/개별 선택, 상세 섹션·레이어 및 피드 폴더 분류. 무압축 저장 방식으로 원본 바이트 유지. 실제 전체 빌드 검증 대기.

S06: 단일 디자인 또는 선택 레이어·섹션 SVG 코드 복사 준비 및 클립보드 쓰기, 준비된 파일 다운로드 대체 경로. 20MB 제한, HTTPS 및 브라우저 권한 필요. Figma 직접 붙여넣기 호환성은 S07 검증 대상.

R06–R09: 자체 문장 조합, 수치·근거 검수 연동, 10개 산업 상세페이지 구성, 확인된 행사 유형별 피드 기획 및 순서 정렬 코드 반영. 상세 사용 방법은 구조화된 입력이 없어 자동 생성하지 않음. 실제 빌드 및 디자인 출력 검증 대기.

### R10-04 build verification
2026-12-07: GitHub Actions run [#6](https://github.com/jyhome1228-cyber/NINEMARKETER/actions/runs/47724695126) at commit `87c2546a634e58a3a67705f9268bddd4145c5165` passed dependency installation, all nine local regression tests, strict TypeScript checks, and Next.js production build. Browser rendering, real SVG imports, mobile UX and deployment remain unverified. R10 remains open.

### P30 deployment preparation
[배포 운영 가이드](docs/deployment.md). CI #73 browser and local QA passed; production deployment remains gated by Firebase, dependency security, policy and manual verification.
