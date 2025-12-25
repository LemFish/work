export const MENUS = {
    admin: {
      brand: '适老外卖 · 管理端',
      items: [
        // { path: '/admin/home', title: '后台首页', icon: 'House' }, // 删除入口
        { path: '/admin/users', title: '用户管理', icon: 'User' },
        { path: '/admin/orders', title: '订单管理', icon: 'List' },
        { path: '/admin/riders', title: '配送员管理', icon: 'Van' },
      ]
    },
  
    courier: {
      brand: '适老外卖 · 配送端',
      items: [
        { path: '/courier/home', title: '配送首页', icon: 'House' },
        { path: '/courier/tasks', title: '配送任务', icon: 'Tickets' }, 
        { path: '/courier/history', title: '历史记录', icon: 'Clock' },
      ]
    },
  
    elder_user: {
      brand: '适老外卖 · 用户',
      items: [
        { path: '/user/home', title: '首页' },
        { path: '/user/orders', title: '订单' },
        { path: '/user/profile', title: '我的' },
      ]
    },
  
    elder_guardian: {
      brand: '适老外卖 · 监管',
      items: [
        { path: '/guardian/home', title: '首页' },
        { path: '/guardian/orders', title: '订单监管' },
        { path: '/guardian/profile', title: '我的' },
      ]
    }
  }