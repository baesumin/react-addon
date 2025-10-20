import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: {
      id: 1,
      name: '홍길동',
      email: 'hong@example.com',
      role: 'admin'
    }
  }),

  actions: {
    updateUser(userData) {
      this.user = { ...this.user, ...userData }
    }
  }
})
