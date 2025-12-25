function wait(ms) { return new Promise(r => setTimeout(r, ms)) }
function now() { return new Date().toISOString() }

const LS_USERS = 'mock_admin_users_v1'
const LS_RIDERS = 'mock_admin_riders_v1'

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : fallback
  } catch {
    return fallback
  }
}
function save(key, list) {
  localStorage.setItem(key, JSON.stringify(list))
}

let USERS = load(LS_USERS, [
  { id: 'U1001', role: 'user', name: '老人A', phone: '13800000001', status: '启用', createdAt: now(), updatedAt: now() },
  { id: 'G1001', role: 'guardian', name: '家属A', phone: '13800000002', status: '启用', createdAt: now(), updatedAt: now() },
])

let RIDERS = load(LS_RIDERS, [
  { id: 'R1001', name: '配送员A', phone: '13800000003', status: '启用', createdAt: now(), updatedAt: now() },
])

function genId(prefix) {
  return prefix + (1000 + Math.floor(Math.random() * 9000))
}

export async function apiListUsers({ role = 'all', keyword = '' } = {}) {
  await wait(120)
  const kw = String(keyword || '').trim()
  let list = USERS
  if (role !== 'all') list = list.filter(x => x.role === role)
  if (kw) list = list.filter(x => (x.name || '').includes(kw) || (x.phone || '').includes(kw))
  return list
}

export async function apiCreateUser(payload) {
  await wait(150)
  const role = payload.role
  const phone = String(payload.phone || '').trim()
  if (!phone) throw new Error('手机号不能为空')
  if (USERS.some(x => x.role === role && x.phone === phone)) throw new Error('同角色下手机号已存在')

  const item = {
    id: role === 'guardian' ? genId('G') : genId('U'),
    role,
    name: payload.name || '',
    phone,
    status: '启用',
    createdAt: now(),
    updatedAt: now(),
  }
  USERS = [item, ...USERS]
  save(LS_USERS, USERS)
  return item
}

export async function apiUpdateUser(id, patch) {
  await wait(120)
  USERS = USERS.map(x => x.id === id ? { ...x, ...patch, updatedAt: now() } : x)
  save(LS_USERS, USERS)
  return { ok: true }
}

export async function apiDeleteUser(id) {
  await wait(120)
  USERS = USERS.filter(x => x.id !== id)
  save(LS_USERS, USERS)
  return { ok: true }
}

export async function apiListRiders(keyword = '') {
  await wait(120)
  const kw = String(keyword || '').trim()
  let list = RIDERS
  if (kw) list = list.filter(x => (x.name || '').includes(kw) || (x.phone || '').includes(kw))
  return list
}

export async function apiCreateRider(payload) {
  await wait(150)
  const phone = String(payload.phone || '').trim()
  if (!phone) throw new Error('手机号不能为空')
  if (RIDERS.some(x => x.phone === phone)) throw new Error('配送员手机号已存在')

  const item = {
    id: genId('R'),
    name: payload.name || '',
    phone,
    status: '启用',
    createdAt: now(),
    updatedAt: now(),
  }
  RIDERS = [item, ...RIDERS]
  save(LS_RIDERS, RIDERS)
  return item
}

export async function apiUpdateRider(id, patch) {
  await wait(120)
  RIDERS = RIDERS.map(x => x.id === id ? { ...x, ...patch, updatedAt: now() } : x)
  save(LS_RIDERS, RIDERS)
  return { ok: true }
}

export async function apiDeleteRider(id) {
  await wait(120)
  RIDERS = RIDERS.filter(x => x.id !== id)
  save(LS_RIDERS, RIDERS)
  return { ok: true }
}