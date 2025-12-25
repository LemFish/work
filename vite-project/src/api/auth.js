// 这里先做 Mock（模拟），未来接后端：把 mock 改成 http.post 即可
// import http from './http'

function wait(ms) {
    return new Promise((r) => setTimeout(r, ms))
  }
  
  export async function apiLogin({ account, password, role }) {
    // ====== 接后端时（占位）： ======
    // return await http.post('/auth/login', { account, password, role })
  
    // ====== 当前 Mock（模拟）： ======
    await wait(500)
  
    // 简单校验：你可以自行加规则
    if (!account || !password || !role) {
      throw new Error('缺少必要参数')
    }
  
    return {
      token: 'mock-token-' + Date.now(),
      role,
      user: {
        id: 'u_' + Math.random().toString(16).slice(2),
        name: account === 'admin' ? '管理员' : '用户',
        role
      }
    }
  }
  
  export async function apiRegister({ role, account, password, name }) {
    // ====== 接后端时（占位）： ======
    // return await http.post('/auth/register', { role, account, password, name })
  
    // ====== 当前 Mock（模拟）： ======
    await wait(500)
    if (!role || !account || !password) throw new Error('缺少必要参数')
    return { ok: true, userId: 'mock-' + Date.now() }
  }