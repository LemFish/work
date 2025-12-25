<template>
  <el-container class="layout">
    <el-aside width="240px">
      <SideMenu :brand="menu.brand" :items="menu.items" />
    </el-aside>

    <el-container>
      <el-header class="header">
        <div class="header-left">
          <div class="page-title">{{ pageTitle }}</div>
        </div>

        <div class="header-right">
          <span class="who">{{ auth.user?.name || '管理员' }}</span>
          <el-button size="large" @click="logout">退出登录</el-button>
        </div>
      </el-header>

      <el-main class="main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

import { House, User, List, Van } from '@element-plus/icons-vue'
import SideMenu from '../components/SideMenu.vue'
import { MENUS } from '../nav/menu'
const menu = MENUS.admin

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const activePath = computed(() => route.path)
const pageTitle = computed(() => route.meta?.title || '管理端')

function logout() {
  auth.logout()
  router.push('/auth/login')
}
</script>

<style scoped>
.layout {
  min-height: 100vh;
}

.aside {
  border-right: 1px solid #e5e7eb;
  background: #fff;
}

.brand {
  height: 64px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  font-weight: 800;
  font-size: 18px;
  border-bottom: 1px solid #e5e7eb;
}

.menu {
  border-right: none;
}

.header {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e5e7eb;
  background: #fff;
}

.page-title {
  font-size: 18px;
  font-weight: 700;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.who {
  font-weight: 600;
}

.main {
  background: #f6f7fb;
  padding: 18px;
}
</style>