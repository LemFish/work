export default [
  {
    path: '/guardian',
    component: () => import('../layouts/ElderLayout.vue'),
    meta: { requiresAuth: true, roles: ['user','guardian'] },
    children: [
      { path: 'home', component: () => import('../pages/guardian/Home.vue'), meta: { title: '监管首页' } },
      { path: 'orders', component: () => import('../pages/guardian/Orders.vue'), meta: { title: '订单监管' } },
      { path: 'orders/:id', component: () => import('../pages/common/OrderDetail.vue'), meta: { title: '订单详情' } },
      { path: 'profile', component: () => import('../pages/guardian/Profile.vue'), meta: { title: '我的信息' } },
    ]
  }
]