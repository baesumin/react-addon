# AI Agent Extension 사용 가이드

Vue Portal에서 데이터를 받아 AI Agent가 채팅을 제공하고, 사용자 응답에 따라 페이지를 제어하는 Chrome Extension입니다.

## 🎯 주요 기능

### 1. AI Agent 채팅
- Vue Portal의 현재 상태를 기반으로 AI와 대화
- 사용자 질문에 대한 지능형 응답
- 대화 히스토리 유지

### 2. 페이지 네비게이션
- AI 응답에 따라 자동으로 페이지 이동
- Vue Router와 완벽한 통합
- 부드러운 페이지 전환

## 🚀 시작하기

### 1단계: Extension 설치

```bash
cd chrome-extension
npm install
npm run build
```

Chrome에서:
1. `chrome://extensions/` 접속
2. "개발자 모드" 활성화
3. "압축해제된 확장 프로그램을 로드합니다" 클릭
4. `chrome-extension/dist` 폴더 선택

### 2단계: Vue Portal 실행

```bash
cd vue-portal
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` 접속

### 3단계: Extension 사용

1. Extension 아이콘 클릭 → 팝업 열기
2. "● 연결됨" 상태 확인
3. 메시지 입력 후 Enter 또는 "전송" 버튼 클릭

## 💬 AI Agent 사용 예시

### 페이지 이동

```
사용자: "대시보드로 이동"
AI: "대시보드로 이동하시겠습니까?"
→ 자동으로 /dashboard로 이동

사용자: "프로필 보기"
AI: "프로필 페이지로 이동하시겠습니까?"
→ 자동으로 /profile로 이동

사용자: "홈으로"
AI: "홈 페이지로 이동하시겠습니까?"
→ 자동으로 /로 이동
```

### 정보 조회

```
사용자: "현재 페이지는?"
AI: "현재 위치는 '/dashboard' 페이지입니다."

사용자: "내 정보 알려줘"
AI: "현재 로그인된 사용자는 '홍길동'입니다."
```

### 도움말

```
사용자: "도움말"
AI: "다음과 같은 것들을 도와드릴 수 있습니다:
• "대시보드로 이동" - 대시보드 페이지로 이동
• "프로필 보기" - 프로필 페이지로 이동
• "홈으로" - 홈 페이지로 이동
• "현재 페이지" - 현재 위치 확인"
```

## 🔧 커스터마이징

### AI 응답 로직 수정

[chrome-extension/background.js](chrome-extension/background.js)의 `generateAIResponse` 함수를 수정하세요:

```javascript
async function generateAIResponse(userMessage, portalData) {
  const lowerMessage = userMessage.toLowerCase()

  // 새로운 키워드 추가
  if (lowerMessage.includes('설정')) {
    return {
      text: '설정 페이지로 이동하시겠습니까?',
      action: {
        type: 'navigate',
        path: '/settings'
      }
    }
  }

  // 기본 응답...
}
```

### 실제 AI API 연동

[chrome-extension/background.js](chrome-extension/background.js)에서 실제 AI API를 사용하세요:

```javascript
async function handleAIQuery(data, sender) {
  const { message: userMessage, portalData, conversationHistory } = data

  // 실제 AI API 호출
  const response = await fetch('https://your-ai-api.com/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer YOUR_API_KEY'
    },
    body: JSON.stringify({
      message: userMessage,
      context: portalData,
      history: conversationHistory
    })
  })

  const aiResponse = await response.json()

  // Popup에 AI 응답 전송
  chrome.runtime.sendMessage({
    type: 'AI_RESPONSE',
    data: {
      text: aiResponse.text,
      action: aiResponse.action // 페이지 이동 액션
    }
  })
}
```

### 페이지 경로 추가

Vue Portal에 새 페이지를 추가한 경우:

1. **Vue Portal** - [vue-portal/src/router/index.js](vue-portal/src/router/index.js)에 라우트 추가:

```javascript
const routes = [
  // ...
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('../views/Settings.vue')
  }
]
```

2. **Extension** - background.js에 키워드 추가 (위 참조)

## 📡 통신 흐름

```
1. 사용자가 메시지 입력
   ↓
2. Popup → Background Script (PROCESS_AI_QUERY)
   ↓
3. Background에서 AI 처리 (포탈 데이터 활용)
   ↓
4. Background → Popup (AI_RESPONSE + action)
   ↓
5. Popup → Content Script (NAVIGATE)
   ↓
6. Content Script → Vue Portal (NAVIGATE_TO)
   ↓
7. Vue Router로 페이지 이동
```

## 🎨 UI 커스터마이징

### 팝업 크기 변경

[chrome-extension/popup/styles.css](chrome-extension/popup/styles.css):

```css
.ai-agent-popup {
  width: 400px;  /* 기본: 380px */
  height: 700px; /* 기본: 600px */
}
```

### 색상 테마 변경

```css
.header {
  background: linear-gradient(135deg, #your-color1 0%, #your-color2 100%);
}

.message.user .message-content {
  background: #your-primary-color;
}
```

## 🔍 디버깅

### Console 로그 확인

1. **Popup 디버깅**
   - 팝업 우클릭 → "검사"
   - Console에서 로그 확인

2. **Content Script 디버깅**
   - Vue Portal 페이지에서 F12
   - Console에서 "포탈 메시지 수신" 로그 확인

3. **Background Script 디버깅**
   - `chrome://extensions/` 접속
   - "서비스 워커" 클릭
   - Console에서 "AI 쿼리 처리" 로그 확인

### 주요 로그 메시지

```
✅ "React 애드온 준비됨" - Extension이 포탈에 연결됨
✅ "포탈 데이터 수신" - 포탈 정보를 받음
✅ "AI 쿼리 처리" - AI가 사용자 메시지를 처리 중
✅ "페이지 네비게이션 요청" - 페이지 이동 시도
```

## 🐛 문제 해결

### Extension이 포탈을 감지하지 못함

**증상**: 팝업에 "● 연결 안됨" 표시

**해결책**:
1. Vue Portal이 `localhost:3000`에서 실행 중인지 확인
2. Extension 새로고침 (`chrome://extensions/`)
3. 페이지 새로고침 (F5)

### AI 응답이 오지 않음

**증상**: 로딩 인디케이터가 계속 표시됨

**해결책**:
1. Background Script 콘솔에서 에러 확인
2. `generateAIResponse` 함수에 console.log 추가
3. 네트워크 연결 확인 (실제 API 사용 시)

### 페이지 이동이 작동하지 않음

**증상**: AI가 "이동하시겠습니까?" 응답 후 아무 일도 없음

**해결책**:
1. Vue Portal 콘솔에서 "페이지 이동 요청" 로그 확인
2. Vue Router에 해당 경로가 있는지 확인
3. Content Script가 로드되었는지 확인

## 📝 데이터 구조

### AI 응답 형식

```javascript
{
  text: "사용자에게 표시할 텍스트",
  action: {  // 선택적
    type: "navigate",
    path: "/destination"
  }
}
```

### 포탈 데이터 형식

```javascript
{
  url: "http://localhost:3000/dashboard",
  title: "Dashboard",
  userInfo: {
    id: 1,
    name: "홍길동",
    email: "hong@example.com",
    role: "admin"
  },
  currentPage: {
    route: "/dashboard",
    params: "",
    breadcrumbs: [...]
  },
  navigationItems: [...]
}
```

## 🚀 프로덕션 배포

### 1. Extension 빌드

```bash
cd chrome-extension
npm run build
```

### 2. manifest.json 수정

실제 포탈 도메인으로 변경:

```json
{
  "content_scripts": [
    {
      "matches": ["https://your-production-domain.com/*"],
      "js": ["content.js"]
    }
  ]
}
```

### 3. Chrome Web Store 배포

1. [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole) 접속
2. 새 항목 생성
3. `dist/` 폴더를 ZIP으로 압축하여 업로드
4. 설명, 스크린샷 등 메타데이터 입력
5. 검토 제출

## 💡 추가 기능 아이디어

### 1. 음성 인식 추가
- Web Speech API 사용
- 음성으로 명령 입력

### 2. 히스토리 저장
- Chrome Storage API 활용
- 이전 대화 내역 복원

### 3. 단축키 지원
- 키보드 단축키로 팝업 열기
- 빠른 명령어 실행

### 4. 알림 기능
- Chrome Notifications API
- 중요한 이벤트 알림

## 📚 참고 자료

- [Chrome Extension API](https://developer.chrome.com/docs/extensions/)
- [Vue Router](https://router.vuejs.org/)
- [React 공식 문서](https://react.dev/)
- [Vite](https://vitejs.dev/)

## 🤝 기여하기

버그 리포트나 기능 제안은 GitHub Issues로 부탁드립니다!
