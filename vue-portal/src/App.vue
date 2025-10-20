<template>
  <div id="app" class="portal-container">
    <header class="portal-header">
      <h1>🚀 Vue.js Portal</h1>
      <nav class="nav-menu">
        <router-link to="/" class="nav-item" :class="{ active: $route.path === '/' }">
          홈
        </router-link>
        <router-link to="/dashboard" class="nav-item" :class="{ active: $route.path === '/dashboard' }">
          대시보드
        </router-link>
        <router-link to="/profile" class="nav-item" :class="{ active: $route.path === '/profile' }">
          프로필
        </router-link>
      </nav>
      <div class="user-info">
        <span>{{ userStore.user.name }}</span>
      </div>
    </header>

    <div class="breadcrumb">
      <span class="breadcrumb-item">
        <a href="/">홈</a>
      </span>
      <span class="breadcrumb-item" v-if="currentRouteName">
        {{ currentRouteName }}
      </span>
    </div>

    <main class="portal-main">
      <router-view />
    </main>

    <footer class="portal-footer">
      <p>© 2024 Vue Portal - AI Agent Integration Example</p>
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useUserStore } from './stores/user'

const route = useRoute()
const userStore = useUserStore()

const currentRouteName = computed(() => {
  const routeNames = {
    '/': '홈',
    '/dashboard': '대시보드',
    '/profile': '프로필'
  }
  return routeNames[route.path] || route.name
})
</script>

<style scoped>
.portal-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.portal-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  gap: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.portal-header h1 {
  margin: 0;
  font-size: 1.5rem;
}

.nav-menu {
  display: flex;
  gap: 1rem;
  flex: 1;
}

.nav-item {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background 0.2s;
}

.nav-item:hover,
.nav-item.active {
  background: rgba(255, 255, 255, 0.2);
}

.user-info {
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
}

.breadcrumb {
  padding: 0.75rem 2rem;
  background: #f5f5f5;
  display: flex;
  gap: 0.5rem;
  font-size: 0.9rem;
}

.breadcrumb-item a {
  color: #667eea;
  text-decoration: none;
}

.breadcrumb-item:not(:last-child)::after {
  content: ' / ';
  margin-left: 0.5rem;
  color: #999;
}

.portal-main {
  flex: 1;
  padding: 2rem;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
}

.portal-footer {
  background: #333;
  color: white;
  text-align: center;
  padding: 1rem;
  margin-top: auto;
}

.portal-footer p {
  margin: 0;
}
</style>
