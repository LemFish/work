import {
    apiGetAllOrders,
    apiUpdateOrderStatus,
    apiStartDelivery,
    apiAppendTrackPoint,
    apiSignOrder
  } from './order'
  
  export async function apiGetCourierTasks() {
    const orders = await apiGetAllOrders()
    return orders.filter(o => o.status === '待接单' || o.status === '已接单' || o.status === '配送中')
  }
  
  export async function apiAcceptTask(orderId) {
    // 接单后进入“已接单”
    return apiUpdateOrderStatus(orderId, '已接单')
  }
  
  export async function apiBeginDelivery(orderId) {
    // 取货后点击开始配送
    return apiStartDelivery(orderId)
  }
  
  export async function apiReportLocation(orderId, { lat, lng, note }) {
    return apiAppendTrackPoint(orderId, { lat, lng, note: note || '上报位置' })
  }
  
  export async function apiCompleteWithSign(orderId, { method, signerName }) {
    return apiSignOrder(orderId, { method, signerName })
  }