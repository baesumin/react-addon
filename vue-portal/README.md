# Vue Portal - AI Agent Integration Example

Chrome Extension과 통합되는 Vue.js 포탈 예시 프로젝트입니다.

## 📋 프로젝트 구조

```
vue-portal/
├── src/
│   ├── views/          # 페이지 컴포넌트
│   │   ├── Home.vue    # 홈 페이지
│   │   ├── Dashboard.vue   # 대시보드
│   │   └── Profile.vue     # 프로필
│   ├── stores/         # Pinia 상태 관리
│   │   └── user.js     # 사용자 스토어
│   ├── router/         # Vue Router 설정
│   │   └── index.js
│   ├── App.vue         # 루트 컴포넌트
│   ├── main.js         # 앱 진입점
│   └── style.css       # 글로벌 스타일
├── index.html
├── vite.config.js
└── package.json
```

## 🚀 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

포탈이 `http://localhost:3000`에서 실행됩니다.

### 3. 프로덕션 빌드

```bash
npm run build
```

## 🎯 주요 기능

### 1. **Chrome Extension 통합**
- Extension으로부터 메시지 수신 ([src/main.js](src/main.js))
- Extension으로 메시지 전송
- 실시간 양방향 통신

### 2. **페이지**

#### 홈 ([src/views/Home.vue](src/views/Home.vue))
- Extension 연동 가이드
- 연결 상태 표시
- 테스트 방법 안내

#### 대시보드 ([src/views/Dashboard.vue](src/views/Dashboard.vue))
- 통계 표시
- 최근 활동 목록
- Extension 테스트 버튼

#### 프로필 ([src/views/Profile.vue](src/views/Profile.vue))
- 사용자 정보 관리
- 프로필 편집 기능

### 3. **상태 관리 (Pinia)**
- 사용자 정보 저장 ([src/stores/user.js](src/stores/user.js))
- Extension에서 접근 가능

### 4. **라우팅 (Vue Router)**
- `/` - 홈
- `/dashboard` - 대시보드
- `/profile` - 프로필

## 📡 Chrome Extension과 통신하기

### Extension으로부터 메시지 수신

포탈의 [src/main.js](src/main.js)에 이미 구현되어 있습니다:

```javascript
window.addEventListener('message', (event) => {
  if (event.data.source === 'react-addon') {
    console.log('Extension 메시지:', event.data)

    switch (event.data.type) {
      case 'AI_QUERY_RECEIVED':
        // AI 쿼리 처리
        break
      case 'ADDON_READY':
        // Extension 준비 완료
        break
    }
  }
})
```

### Extension으로 메시지 전송

```javascript
window.postMessage({
  type: 'PORTAL_RESPONSE',
  source: 'vue-portal',
  data: {
    message: '응답 데이터',
    timestamp: Date.now()
  }
}, '*')
```

### 대시보드에서 테스트

[대시보드](src/views/Dashboard.vue) 페이지에서 "Extension에 테스트 메시지 전송" 버튼을 클릭하여 통신을 테스트할 수 있습니다.

## 🔧 Extension과 함께 사용하기

### 1. Chrome Extension 설정

Extension의 `manifest.json`에서 이 포탈의 URL을 설정하세요:

```json
"content_scripts": [
  {
    "matches": ["http://localhost:3000/*"],
    "js": ["content.js"],
    "run_at": "document_end"
  }
]
```

### 2. Extension 빌드 및 설치

```bash
cd ../chrome-extension
npm install
npm run build
```

Chrome에서 `chrome://extensions/`로 이동하여 `dist/` 폴더를 로드합니다.

### 3. 포탈 실행

```bash
cd ../vue-portal
npm run dev
```

### 4. 테스트

1. 브라우저에서 `http://localhost:3000` 접속
2. Chrome Extension 아이콘 클릭하여 팝업 열기
3. 팝업에서 연결 상태 확인 ("포탈 연결됨")
4. AI 쿼리 입력 및 전송
5. 브라우저 콘솔(F12)에서 메시지 로그 확인

## 📊 데이터 흐름

```
Vue Portal (localhost:3000)
    ↕ postMessage
Content Script (Extension)
    ↕ Chrome API
Background Worker (Extension)
    ↕ Chrome API
Popup (Extension UI)
```

## 🎨 커스터마이징

### 1. 새 페이지 추가

```bash
# 1. 컴포넌트 생성
touch src/views/NewPage.vue

# 2. 라우트 추가 (src/router/index.js)
import NewPage from '../views/NewPage.vue'

const routes = [
  // ...
  { path: '/new-page', name: 'NewPage', component: NewPage }
]
```

### 2. Extension 메시지 핸들러 추가

[src/main.js](src/main.js)에서:

```javascript
case 'NEW_MESSAGE_TYPE':
  // 새로운 메시지 타입 처리
  handleNewMessage(event.data.data)
  break
```

### 3. 스타일 변경

- 글로벌 스타일: [src/style.css](src/style.css)
- 컴포넌트별 스타일: 각 `.vue` 파일의 `<style scoped>` 섹션

## 🔍 디버깅

### Extension 통신 확인

```javascript
// 브라우저 콘솔(F12)에서
window.postMessage({
  type: 'TEST',
  source: 'vue-portal',
  data: { test: true }
}, '*')
```

### Vue Devtools

Chrome Extension으로 [Vue Devtools](https://chrome.google.com/webstore/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd) 설치 권장

### Console 로그

모든 Extension 메시지는 자동으로 콘솔에 로깅됩니다:

```
Extension 메시지: { type: 'AI_QUERY', data: {...} }
```

## 📦 빌드 및 배포

### 개발 빌드

```bash
npm run build
```

빌드된 파일은 `dist/` 폴더에 생성됩니다.

### 프로덕션 배포

1. `vite.config.js`에서 base URL 설정:

```javascript
export default defineConfig({
  base: '/your-base-path/',
  // ...
})
```

2. 빌드 실행:

```bash
npm run build
```

3. `dist/` 폴더를 웹 서버에 배포

## 🌐 실제 환경에 배포하기

### Extension manifest.json 업데이트

실제 포탈 도메인으로 변경:

```json
"content_scripts": [
  {
    "matches": ["https://your-actual-domain.com/*"],
    "js": ["content.js"]
  }
]
```

### CORS 설정 (필요시)

백엔드 API가 있는 경우 CORS 설정이 필요할 수 있습니다:

```javascript
// Vue 개발 서버 프록시 (vite.config.js)
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'https://api.your-domain.com',
        changeOrigin: true
      }
    }
  }
})
```

## 🔐 보안 고려사항

### postMessage 검증

항상 메시지의 출처를 확인하세요:

```javascript
window.addEventListener('message', (event) => {
  // source 확인
  if (event.data.source !== 'react-addon') {
    return
  }

  // origin 확인 (프로덕션에서)
  if (event.origin !== 'chrome-extension://expected-extension-id') {
    return
  }

  // 메시지 처리
})
```

### 민감한 데이터

민감한 사용자 데이터는 Extension으로 전송하지 마세요. 필요한 최소한의 정보만 전송합니다.

## 🐛 문제 해결

### Extension이 포탈을 감지하지 못함
1. Extension이 설치되고 활성화되어 있는지 확인
2. manifest.json의 matches URL이 현재 URL과 일치하는지 확인
3. 페이지 새로고침 (F5)
4. Extension 재로드 (`chrome://extensions/`)

### 메시지가 수신되지 않음
1. 브라우저 콘솔에서 에러 확인
2. `event.data.source` 값 확인
3. Extension의 Content Script가 로드되었는지 확인

### 스타일이 깨짐
1. `npm install` 다시 실행
2. 개발 서버 재시작
3. 브라우저 캐시 삭제

## 📚 관련 문서

- [Vue.js 공식 문서](https://vuejs.org/)
- [Vue Router](https://router.vuejs.org/)
- [Pinia (상태 관리)](https://pinia.vuejs.org/)
- [Vite](https://vitejs.dev/)
- [Chrome Extension API](https://developer.chrome.com/docs/extensions/)

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

MIT License
