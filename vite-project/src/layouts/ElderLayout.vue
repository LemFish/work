<template>
  <div class="wrap">
    <el-header class="header">
      <div class="left">
        <div class="brand">{{ brandText }}</div>
        <div class="sub">{{ route.meta?.title || '' }}</div>
      </div>

      <div class="right">
        <span class="who">{{ auth.user?.name || '用户' }}</span>
        <el-button size="large" @click="logout">退出</el-button>
      </div>
    </el-header>

    <div class="nav">
      <el-button
        size="large"
        class="navbtn"
        :type="isActive(homePath) ? 'primary' : 'default'"
        @click="go(homePath)"
      >
        首页
      </el-button>

      <el-button
        size="large"
        class="navbtn"
        :type="isActive(ordersPath) ? 'primary' : 'default'"
        @click="go(ordersPath)"
      >
        订单
      </el-button>

      <el-button
        size="large"
        class="navbtn"
        :type="isActive(profilePath) ? 'primary' : 'default'"
        @click="go(profilePath)"
      >
        我的
      </el-button>
    </div>

    <el-main class="main">
      <router-view />
    </el-main>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const brandText = computed(() => auth.role === 'guardian' ? '适老外卖 · 监管' : '适老外卖 · 用户')

const homePath = computed(() => auth.role === 'guardian' ? '/guardian/home' : '/user/home')
const ordersPath = computed(() => auth.role === 'guardian' ? '/guardian/orders' : '/user/orders')
const profilePath = computed(() => auth.role === 'guardian' ? '/guardian/profile' : '/user/profile')

function go(path) {
  router.push(path)
}
function isActive(path) {
  return route.path === path
}
function logout() {
  auth.logout()
  router.push('/auth/login')
}
</script>

<style scoped>
.wrap { min-height: 100vh; background: #f6f7fb; }

.header {
  height: 76px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
}

.left { display: flex; flex-direction: column; gap: 4px; }
.brand { font-weight: 900; font-size: 20px; }
.sub { color: #6b7280; font-size: 14px; }

.right { display: flex; align-items: center; gap: 12px; }
.who { font-weight: 700; }

.nav {
  padding: 14px 18px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.navbtn {
  min-width: 120px;
  font-size: 18px;
}

.main { padding: 18px; }
</style>