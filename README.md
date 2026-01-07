# Mermaid Diagram Creator - Figma Plugin

Figma에서 아름다운 Mermaid 다이어그램을 생성하고 삽입할 수 있는 플러그인입니다.

## ✨ 기능

### 1. Mermaid 코드 편집기
- 실시간 코드 편집
- 문법 하이라이팅
- 예제 템플릿 (Flowchart, Sequence, Class, State, ER, Gantt)
- 빠른 스타일 버튼으로 노드 스타일 추가

### 2. 실시간 프리뷰
- 코드 변경 시 자동 렌더링
- 6가지 예쁜 테마 선택 가능
  - Colorful Modern
  - Pastel Dream
  - Ocean Blue
  - Warm Sunset
  - **Figma Style** (스크린샷과 같은 스타일)
  - Minimal Dark

### 3. Figma에 삽입
- **SVG로 삽입**: 벡터 형태로 삽입되어 편집 가능
- **PNG로 삽입**: 이미지 형태로 삽입 (2x 고해상도)

### 4. 다운로드
- SVG 파일 다운로드
- PNG 파일 다운로드 (3x 고해상도)

### 5. 아카이빙
- 다이어그램을 타이틀, 메모와 함께 저장
- 날짜별 정렬
- 저장된 다이어그램 불러오기
- 최대 50개까지 저장 가능

## 🚀 설치 방법

### 개발 모드로 실행

1. 이 폴더를 Figma 플러그인으로 등록:
   - Figma Desktop 앱 실행
   - `Plugins` → `Development` → `Import plugin from manifest...`
   - 이 폴더의 `manifest.json` 파일 선택

2. 플러그인 실행:
   - 우클릭 → `Plugins` → `Development` → `Mermaid Diagram Creator`

## 🎨 테마 미리보기

### Figma Style (기본)
스크린샷과 같은 컬러풀한 플로차트 스타일:
- 시작점: 진한 보라색
- 프로세스: 베이지/크림색
- 결정: 연보라색
- 종료점: 민트 그린
- 데이터베이스: 노란색

## 📝 사용 예시

```mermaid
flowchart TD
    A([Start point]) --> B[Page / Process]
    B <-.-> C[(Database)]
    B --> D{Decision}
    D -->|Yes| E[Page / Process]
    D -->|No| G[Page / Process]
    G --> H[/Input/Output/]
    H --> I([End point])

    style A fill:#3D3A6D,stroke:#3D3A6D,color:#fff
    style I fill:#4DB6AC,stroke:#4DB6AC,color:#fff
    style C fill:#FFEB3B,stroke:#FBC02D,color:#5D4037
    style D fill:#F3E5F5,stroke:#CE93D8,color:#7B1FA2
```

## 🛠 개발

```bash
# 의존성 설치
npm install

# 빌드
npm run build

# 감시 모드 (개발 시)
npm run watch
```

## 📁 프로젝트 구조

```
figma-mermaid-plugin/
├── manifest.json          # Figma 플러그인 매니페스트
├── package.json
├── tsconfig.json
├── src/
│   ├── code.ts           # Figma 샌드박스 코드
│   └── ui/
│       ├── ui.tsx        # 메인 React 앱
│       ├── styles.ts     # CSS 스타일
│       ├── themes.ts     # Mermaid 테마 설정
│       ├── types.ts      # TypeScript 타입
│       ├── icons.tsx     # SVG 아이콘
│       └── components/
│           ├── Editor.tsx    # 코드 편집기
│           ├── Preview.tsx   # 프리뷰 패널
│           ├── Archives.tsx  # 아카이브 목록
│           ├── SaveModal.tsx # 저장 모달
│           └── ActionBar.tsx # 액션 바
├── scripts/
│   └── build-html.js     # HTML 빌드 스크립트
└── dist/                 # 빌드 결과물
    ├── code.js
    └── ui.html
```

## 📄 라이선스

MIT License
