function wait(ms) { return new Promise(r => setTimeout(r, ms)) }
function now() { return new Date().toISOString() }

const LS_ORDERS = 'mock_orders_v1'

function loadOrders(defaultOrders) {
  try {
    const raw = localStorage.getItem(LS_ORDERS)
    if (!raw) return defaultOrders
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : defaultOrders
  } catch {
    return defaultOrders
  }
}

function saveOrders(orders) {
  localStorage.setItem(LS_ORDERS, JSON.stringify(orders))
}

let ORDERS = loadOrders([
  {
    id: 'O1001',
    elderPhone: '13800000001',
    shop: '清淡粥铺',
    itemsText: '清淡粥（软烂）×1',
    amount: 12,
    address: '社区1号楼 2单元 301',
    specialNeed: '少盐',
    status: '待接单',
    createdAt: now(),
    etaMinutes: 35,
    trackingPoints: [],
    sign: { signed: false, method: '', signerName: '', signedAt: '' },
  },
  {
    id: 'O1002',
    elderPhone: '13800000001',
    shop: '家常小炒',
    itemsText: '番茄炒蛋盖饭×1',
    amount: 18,
    address: '社区1号楼 2单元 301',
    specialNeed: '不要辣',
    status: '配送中',
    createdAt: now(),
    etaMinutes: 20,
    trackingPoints: [
      { t: now(), lat: 39.90, lng: 116.39, note: '已出发' }
    ],
    sign: { signed: false, method: '', signerName: '', signedAt: '' },
  },
])

export async function apiGetAllOrders() {
  await wait(200)
  return ORDERS
}

export async function apiGetMyOrders(elderPhone) {
  await wait(200)
  if (!elderPhone) return []
  return ORDERS.filter(o => o.elderPhone === elderPhone)
}

export async function apiGetOrdersByElderPhone(elderPhone) {
  await wait(200)
  if (!elderPhone) return []
  return ORDERS.filter(o => o.elderPhone === elderPhone)
}

export async function apiGetOrderDetail(id) {
  await wait(150)
  return ORDERS.find(o => o.id === id) || null
}

export async function apiCreateOrder(payload) {
  // payload: { elderPhone, shop, itemsText, amount, address, specialNeed, etaMinutes }
  await wait(250)
  const id = 'O' + (1000 + Math.floor(Math.random() * 9000))
  const order = {
    id,
    elderPhone: payload.elderPhone,
    shop: payload.shop,
    itemsText: payload.itemsText,
    amount: payload.amount,
    address: payload.address,
    specialNeed: payload.specialNeed || '',
    status: '待接单',
    createdAt: now(),
    etaMinutes: payload.etaMinutes || 40,
    trackingPoints: [],
    sign: { signed: false, method: '', signerName: '', signedAt: '' },
  }
  ORDERS = [order, ...ORDERS]
  saveOrders(ORDERS)
  return order
}

export async function apiUpdateOrderStatus(id, status) {
  await wait(150)
  ORDERS = ORDERS.map(o => o.id === id ? { ...o, status } : o)
  saveOrders(ORDERS)
  return { ok: true }
}

export async function apiStartDelivery(id) {
  await wait(150)
  ORDERS = ORDERS.map(o => {
    if (o.id !== id) return o
    const pts = o.trackingPoints || []
    return {
      ...o,
      status: '配送中',
      trackingPoints: [...pts, { t: now(), lat: 39.90, lng: 116.39, note: '开始配送' }]
    }
  })
  saveOrders(ORDERS)
  return { ok: true }
}

export async function apiAppendTrackPoint(id, point) {
  await wait(120)
  ORDERS = ORDERS.map(o => {
    if (o.id !== id) return o
    const pts = o.trackingPoints || []
    return { ...o, trackingPoints: [...pts, { t: now(), ...point }] }
  })
  saveOrders(ORDERS)
  return { ok: true }
}

export async function apiSignOrder(id, { method, signerName }) {
  await wait(150)
  ORDERS = ORDERS.map(o => {
    if (o.id !== id) return o
    return {
      ...o,
      status: '已完成',
      sign: { signed: true, method: method || '本人签收', signerName: signerName || '老人', signedAt: now() }
    }
  })
  saveOrders(ORDERS)
  return { ok: true }
}