export default [
    {
      path: '/',
      redirect: '/auth/login'
    },
    {
      path: '/auth',
      component: () => import('../layouts/BlankLayout.vue'),
      children: [
        { path: 'login', component: () => import('../pages/auth/Login.vue') },
        { path: 'register', component: () => import('../pages/auth/Register.vue') },
      ]
    }
  ]