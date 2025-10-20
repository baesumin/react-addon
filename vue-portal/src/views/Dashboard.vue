<template>
  <div class="dashboard">
    <h2>📊 대시보드</h2>

    <div class="dashboard-grid">
      <div class="card" data-card="metrics">
        <h3>통계</h3>
        <div class="stat">
          <span class="stat-value">1,234</span>
          <span class="stat-label">방문자 수</span>
        </div>
      </div>

      <div class="card" data-card="activity">
        <h3>최근 활동</h3>
        <ul class="activity-list">
          <li v-for="activity in activities" :key="activity.id">
            {{ activity.text }}
          </li>
        </ul>
      </div>

      <div class="card" data-card="quick-actions">
        <h3>빠른 작업</h3>
        <div class="action-buttons">
          <button @click="sendTestMessage">Extension에 테스트 메시지 전송</button>
          <button @click="refreshData">데이터 새로고침</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activities = ref([
  { id: 1, text: '새로운 사용자 등록' },
  { id: 2, text: '데이터 업데이트 완료' },
  { id: 3, text: '시스템 백업 완료' }
])

const sendTestMessage = () => {
  window.postMessage({
    type: 'TEST_MESSAGE',
    source: 'vue-portal',
    data: {
      message: 'Dashboard에서 보낸 테스트 메시지',
      timestamp: Date.now()
    }
  }, '*')
  alert('Extension으로 테스트 메시지를 전송했습니다!')
}

const refreshData = () => {
  console.log('데이터 새로고침...')
  activities.value = [
    { id: Date.now(), text: '방금 새로고침됨' },
    ...activities.value
  ]
}
</script>

<style scoped>
.dashboard {
  max-width: 1000px;
}

h2 {
  color: #667eea;
  margin-bottom: 1.5rem;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.card {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.card h3 {
  color: #333;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
}

.stat-value {
  font-size: 2.5rem;
  font-weight: bold;
  color: #667eea;
}

.stat-label {
  color: #666;
  margin-top: 0.5rem;
}

.activity-list {
  list-style: none;
  padding: 0;
}

.activity-list li {
  padding: 0.75rem;
  border-bottom: 1px solid #eee;
}

.activity-list li:last-child {
  border-bottom: none;
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.action-buttons button {
  padding: 0.75rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background 0.2s;
}

.action-buttons button:hover {
  background: #5568d3;
}
</style>
