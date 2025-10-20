import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import './style.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

// Chrome Extension과의 통신을 위한 이벤트 리스너
window.addEventListener('message', (event) => {
  if (event.data.source === 'react-addon') {
    console.log('React 애드온으로부터 메시지 수신:', event.data)

    // 애드온 메시지 처리
    switch (event.data.type) {
      case 'AI_QUERY_RECEIVED':
        console.log('AI 쿼리:', event.data.data)
        // Vue 앱 내에서 AI 쿼리 처리
        break
      case 'NAVIGATE_TO':
        console.log('페이지 이동 요청:', event.data.data)
        // Vue Router로 페이지 이동
        if (event.data.data.path) {
          router.push(event.data.data.path)
        }
        break
      default:
        console.log('알 수 없는 메시지 타입:', event.data.type)
    }
  }
})

// 애드온에게 포탈 준비 완료 신호 전송
setTimeout(() => {
  window.postMessage({
    type: 'PORTAL_READY',
    source: 'vue-portal',
    data: {
      appVersion: '1.0.0',
      capabilities: ['ai-query', 'data-extraction']
    }
  }, '*')
}, 1000)
