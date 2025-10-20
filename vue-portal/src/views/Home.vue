<template>
  <div class="home">
    <h2>🏠 홈 페이지</h2>
    <div class="welcome-card">
      <h3>AI Agent Chrome Extension 연동 예시</h3>
      <p>이 포탈은 React 기반 AI Agent Chrome Extension과 통합됩니다.</p>

      <div class="info-section">
        <h4>📌 주요 기능</h4>
        <ul>
          <li>Chrome Extension의 AI 에이전트와 실시간 통신</li>
          <li>포탈 데이터를 Extension으로 자동 전달</li>
          <li>DOM 변화 감지 및 동기화</li>
          <li>Vue.js와 React 간의 완벽한 통합</li>
        </ul>
      </div>

      <div class="test-section">
        <h4>🧪 테스트 방법</h4>
        <ol>
          <li>Chrome Extension을 빌드하여 설치합니다</li>
          <li>이 Vue Portal을 실행합니다</li>
          <li>Extension 아이콘을 클릭하여 팝업을 엽니다</li>
          <li>AI 쿼리를 입력하여 통신을 테스트합니다</li>
        </ol>
      </div>

      <div class="status-info">
        <p><strong>포탈 상태:</strong> <span class="status-active">활성</span></p>
        <p><strong>Extension 통신:</strong> {{ extensionConnected ? '연결됨' : '대기 중' }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const extensionConnected = ref(false)

onMounted(() => {
  // Extension 연결 감지
  window.addEventListener('message', (event) => {
    if (event.data.source === 'react-addon' && event.data.type === 'ADDON_READY') {
      extensionConnected.value = true
      console.log('Extension 연결 완료')
    }
  })
})
</script>

<style scoped>
.home {
  max-width: 800px;
}

h2 {
  color: #667eea;
  margin-bottom: 1.5rem;
}

.welcome-card {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.welcome-card h3 {
  color: #333;
  margin-bottom: 1rem;
}

.info-section,
.test-section,
.status-info {
  margin-top: 1.5rem;
}

.info-section h4,
.test-section h4 {
  color: #667eea;
  margin-bottom: 0.75rem;
}

.info-section ul,
.test-section ol {
  margin-left: 1.5rem;
  line-height: 1.8;
}

.status-info {
  padding-top: 1.5rem;
  border-top: 1px solid #eee;
}

.status-info p {
  margin: 0.5rem 0;
}

.status-active {
  color: #52c41a;
  font-weight: bold;
}
</style>
