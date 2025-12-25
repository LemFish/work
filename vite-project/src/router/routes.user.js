export default [
  {
    path: '/user',
    component: () => import('../layouts/ElderLayout.vue'),
    meta: { requiresAuth: true, roles: ['user','guardian'] },
    children: [
      { path: 'home', component: () => import('../pages/user/Home.vue'), meta: { title: '点外卖' } },
      { path: 'orders', component: () => import('../pages/user/Orders.vue'), meta: { title: '我的订单' } },
      { path: 'orders/:id', component: () => import('../pages/common/OrderDetail.vue'), meta: { title: '订单详情' } },

      { path: 'checkout', component: () => import('../pages/user/Checkout.vue'), meta: { title: '确认订单' } },

      { path: 'profile', component: () => import('../pages/user/Profile.vue'), meta: { title: '个人中心' } },
    ]
  }
]