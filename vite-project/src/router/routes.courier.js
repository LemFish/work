export default [
  {
    path: '/courier',
    component: () => import('../layouts/CourierLayout.vue'),
    meta: { requiresAuth: true, roles: ['courier'] },
    children: [
      { path: 'home', component: () => import('../pages/courier/Home.vue'), meta: { title: '配送首页' } },
      { path: 'tasks', component: () => import('../pages/courier/Tasks.vue'), meta: { title: '配送任务' } },
      { path: 'history', component: () => import('../pages/courier/History.vue'), meta: { title: '历史记录' } },
    ]
  }
]