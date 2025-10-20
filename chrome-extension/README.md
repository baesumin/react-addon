# AI Agent Chrome Extension

Vue.js 포탈과 통합되는 React 기반 AI Agent Chrome Extension입니다.

## 📋 프로젝트 구조

```
chrome-extension/
├── popup/              # React 팝업 UI
│   ├── App.jsx        # 메인 React 컴포넌트
│   ├── main.jsx       # React 앱 진입점
│   ├── index.html     # 팝업 HTML
│   └── styles.css     # 스타일시트
├── content.js         # 콘텐츠 스크립트 (포탈 통합)
├── background.js      # 백그라운드 서비스 워커
├── manifest.json      # Chrome 확장 프로그램 설정
├── vite.config.js     # Vite 빌드 설정
├── build-post.js      # 빌드 후처리 스크립트
└── package.json       # 프로젝트 의존성
```

## 🚀 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 모드

```bash
npm run dev
```

### 3. 프로덕션 빌드

```bash
npm run build
```

빌드된 파일은 `dist/` 폴더에 생성됩니다.

## 📦 Chrome에 Extension 설치하기

### 방법 1: 개발자 모드로 설치

1. Chrome 브라우저에서 `chrome://extensions/` 접속
2. 우측 상단의 **개발자 모드** 활성화
3. **압축해제된 확장 프로그램을 로드합니다** 클릭
4. 이 프로젝트의 `dist/` 폴더 선택

### 방법 2: 빌드 후 설치 (권장)

```bash
# 빌드 실행
npm run build

# Chrome Extensions 페이지에서 dist/ 폴더 로드
```

## 🔧 주요 기능

### 1. **팝업 UI (popup/App.jsx)**
- React 기반 채팅 인터페이스
- Vue.js 포탈과의 연결 상태 확인
- AI 쿼리 입력 및 전송
- 실시간 메시지 수신 및 표시

### 2. **콘텐츠 스크립트 (content.js)**
- Vue.js 포탈 자동 감지
- 포탈 DOM에 AI 인터페이스 삽입
- 포탈 데이터 추출 (사용자 정보, 네비게이션, 페이지 정보)
- DOM 변화 실시간 감지
- 양방향 메시지 통신

### 3. **백그라운드 워커 (background.js)**
- AI 쿼리 처리
- Extension과 Content Script 간 메시지 중계

## 📡 통신 구조

```
Vue.js Portal ←→ Content Script ←→ Background Worker
                      ↕
              Popup (React UI)
```

### 메시지 타입

#### Extension → Portal
- `ADDON_READY`: Extension 준비 완료
- `AI_QUERY`: AI 쿼리 전송
- `GET_DOM_DATA`: DOM 데이터 요청

#### Portal → Extension
- `PORTAL_RESPONSE`: 포탈 응답
- `DOM_DATA`: DOM 데이터 전송
- `PORTAL_READY`: 포탈 준비 완료

## 🎯 Vue.js 포탈 통합하기

### 1. manifest.json 수정

`content_scripts`의 `matches`를 실제 포탈 URL로 변경하세요:

```json
"content_scripts": [
  {
    "matches": ["https://your-portal.com/*"],  // 실제 포탈 URL로 변경
    "js": ["content.js"],
    "run_at": "document_end"
  }
]
```

### 2. Vue.js 포탈에서 메시지 수신

```javascript
// Vue.js 포탈의 main.js 또는 App.vue
window.addEventListener('message', (event) => {
  if (event.data.source === 'react-addon') {
    console.log('Extension 메시지:', event.data)

    switch (event.data.type) {
      case 'AI_QUERY_RECEIVED':
        // AI 쿼리 처리
        break
    }
  }
})
```

### 3. Vue.js 포탈에서 Extension으로 메시지 전송

```javascript
window.postMessage({
  type: 'PORTAL_RESPONSE',
  source: 'vue-portal',
  data: { message: '응답 데이터' }
}, '*')
```

## 🔐 권한 설명

- `activeTab`: 현재 활성 탭에 접근
- `storage`: Chrome 스토리지 사용
- `scripting`: 동적 스크립트 실행

## 🛠️ 개발 팁

### Hot Reload
개발 중에는 `npm run dev`를 실행하고, Chrome Extensions 페이지에서 수동으로 새로고침하세요.

### 디버깅
- **팝업 디버깅**: 팝업을 열고 우클릭 → 검사
- **Content Script 디버깅**: 포탈 페이지에서 F12 → Console
- **Background Worker 디버깅**: `chrome://extensions/` → "서비스 워커" 클릭

### 로그 확인
```javascript
// Content Script
console.log('Content script:', data)

// Background Worker
console.log('Background:', data)

// Popup
console.log('Popup:', data)
```

## 📝 커스터마이징

### AI 처리 로직 추가

[background.js](background.js:3-11) 파일에서 AI 처리 로직을 구현하세요:

```javascript
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'PROCESS_AI') {
    // 여기에 실제 AI API 호출 로직 추가
    const aiResponse = await callAIAPI(message.data)

    chrome.runtime.sendMessage({
      type: 'PORTAL_RESPONSE',
      data: { text: aiResponse }
    })
  }
})
```

### 스타일 변경

[popup/styles.css](popup/styles.css)에서 팝업 스타일을 수정하세요.

## 🐛 문제 해결

### Extension이 포탈을 감지하지 못함
- manifest.json의 `matches` URL이 올바른지 확인
- 포탈 페이지를 새로고침
- Extension을 재로드

### 메시지가 전송되지 않음
- Console에서 에러 확인
- `source` 필드가 올바른지 확인
- 메시지 리스너가 등록되었는지 확인

## 📄 라이선스

MIT License

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
