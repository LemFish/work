import { defineStore } from 'pinia'
import { apiLogin, apiRegister } from '../api/auth'

const LS_TOKEN = 'token'
const LS_ROLE = 'role'
const LS_USER = 'user'

function safeParse(json, fallback = null) {
  try {
    return json ? JSON.parse(json) : fallback
  } catch {
    return fallback
  }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    // 关键：即使你忘了调用 restore()，也不会是空状态
    token: localStorage.getItem(LS_TOKEN) || '',
    role: localStorage.getItem(LS_ROLE) || '', // 'user' | 'guardian' | 'admin' | 'courier'
    user: safeParse(localStorage.getItem(LS_USER), null), // { id, name, role, account, phone? }
  }),

  getters: {
    isAuthed: (s) => !!s.token,
  },

  actions: {
    restore() {
      this.token = localStorage.getItem(LS_TOKEN) || ''
      this.role = localStorage.getItem(LS_ROLE) || ''
      this.user = safeParse(localStorage.getItem(LS_USER), null)
    },

    async login({ account, password, role }) {
      const res = await apiLogin({ account, password, role })

      this.token = res.token
      this.role = res.role
      this.user = res.user

      // 关键：user/guardian 强制“账号=手机号”，并显式写入 phone
      if (this.role === 'user' || this.role === 'guardian') {
        if (!this.user) this.user = {}
        this.user.account = account
        this.user.phone = account
      }

      localStorage.setItem(LS_TOKEN, this.token)
      localStorage.setItem(LS_ROLE, this.role)
      localStorage.setItem(LS_USER, JSON.stringify(this.user))
    },

    async register(payload) {
      // payload: { role, account, password, name }
      const res = await apiRegister(payload)
      return res
    },

    logout() {
      this.token = ''
      this.role = ''
      this.user = null
      localStorage.removeItem(LS_TOKEN)
      localStorage.removeItem(LS_ROLE)
      localStorage.removeItem(LS_USER) // 你之前漏了这行
    }
  }
})