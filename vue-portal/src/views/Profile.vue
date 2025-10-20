<template>
  <div class="profile">
    <h2>👤 프로필</h2>

    <div class="profile-card">
      <div class="profile-header">
        <div class="avatar">{{ user.name.charAt(0) }}</div>
        <div class="profile-info">
          <h3>{{ user.name }}</h3>
          <p>{{ user.email }}</p>
          <span class="role-badge">{{ user.role }}</span>
        </div>
      </div>

      <div class="profile-details">
        <div class="detail-item">
          <label>이름</label>
          <input v-model="user.name" @change="updateProfile" />
        </div>
        <div class="detail-item">
          <label>이메일</label>
          <input v-model="user.email" @change="updateProfile" />
        </div>
        <div class="detail-item">
          <label>역할</label>
          <input v-model="user.role" @change="updateProfile" />
        </div>
      </div>

      <div class="profile-actions">
        <button @click="saveProfile">프로필 저장</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useUserStore } from '../stores/user'

const userStore = useUserStore()
const user = computed(() => userStore.user)

const updateProfile = () => {
  console.log('프로필 업데이트:', user.value)
}

const saveProfile = () => {
  userStore.updateUser(user.value)
  alert('프로필이 저장되었습니다!')
}
</script>

<style scoped>
.profile {
  max-width: 600px;
}

h2 {
  color: #667eea;
  margin-bottom: 1.5rem;
}

.profile-card {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #eee;
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  font-weight: bold;
}

.profile-info h3 {
  margin: 0 0 0.5rem 0;
  color: #333;
}

.profile-info p {
  margin: 0 0 0.5rem 0;
  color: #666;
}

.role-badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: #667eea;
  color: white;
  border-radius: 12px;
  font-size: 0.85rem;
}

.profile-details {
  margin-top: 1.5rem;
}

.detail-item {
  margin-bottom: 1rem;
}

.detail-item label {
  display: block;
  margin-bottom: 0.5rem;
  color: #666;
  font-size: 0.9rem;
}

.detail-item input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.profile-actions {
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid #eee;
}

.profile-actions button {
  padding: 0.75rem 2rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: background 0.2s;
}

.profile-actions button:hover {
  background: #5568d3;
}
</style>
