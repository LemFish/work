import axios from 'axios'
import { useAuthStore } from '../stores/auth'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000,
})

http.interceptors.request.use((config) => {
  // 在 Pinia 外使用 store：确保 store 已创建（main.js 已 app.use(pinia)）
  const auth = useAuthStore()
  if (auth.token) {
    config.headers.Authorization = `Bearer ${auth.token}`
  }
  return config
})

http.interceptors.response.use(
  (resp) => resp.data,
  (err) => {
    // 预留：401（未授权）统一退出
    const status = err?.response?.status
    if (status === 401) {
      const auth = useAuthStore()
      auth.logout()
      // 注意：这里不直接 router.push，避免循环依赖；可在页面层处理或做事件总线
    }
    return Promise.reject(err)
  }
)

export default http