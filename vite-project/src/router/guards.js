import { useAuthStore } from '../stores/auth'

const roleHome = {
  user: '/user/home',
  guardian: '/guardian/home',
  courier: '/courier/home',
  admin: '/admin/home',
}

export function setupGuards(router) {
  router.beforeEach((to) => {
    const auth = useAuthStore()
    if (!auth.token) auth.restore()

    const requiresAuth = !!to.meta.requiresAuth
    const roles = to.meta.roles || null

    // 1) 需要登录但未登录
    if (requiresAuth && !auth.isAuthed) {
      return { path: '/auth/login', query: { redirect: to.fullPath } }
    }

    // 2) 已登录但无权限
    if (requiresAuth && roles && roles.length) {
      if (!roles.includes(auth.role)) {
        return { path: '/403' }
      }
    }

    // 3) 已登录访问登录页：直接送回角色首页
    if ((to.path === '/auth/login' || to.path === '/auth/register') && auth.isAuthed) {
      return roleHome[auth.role] || '/403'
    }

    return true
  })
}

export { roleHome }