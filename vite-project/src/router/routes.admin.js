export default [
  {
    path: '/admin',
    component: () => import('../layouts/AdminLayout.vue'),
    meta: { requiresAuth: true, roles: ['admin'] },
    children: [
      { path: 'home', redirect: '/admin/users' }, // ✅ 兼容守卫 & 兼容旧入口
      { path: 'users', component: () => import('../pages/admin/Users.vue'), meta: { title: '用户管理' } },
      { path: 'orders', component: () => import('../pages/admin/Orders.vue'), meta: { title: '订单管理' } },
      { path: 'riders', component: () => import('../pages/admin/Riders.vue'), meta: { title: '配送员管理' } },
    ]
  }
]