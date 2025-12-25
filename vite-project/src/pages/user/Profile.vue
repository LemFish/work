<template>
    <div>
      <h2>我的</h2>
  
      <el-card shadow="never" class="card">
        <el-descriptions :column="1" size="large" border>
          <el-descriptions-item label="身份（Role（角色））">{{ auth.role }}</el-descriptions-item>
          <el-descriptions-item label="手机号（Phone（手机号））">{{ phone }}</el-descriptions-item>
          <el-descriptions-item label="账号（Account（账号））">{{ auth.user?.account || '' }}</el-descriptions-item>
        </el-descriptions>
  
        <el-divider />
  
        <div class="btns">
          <el-button size="large" type="danger" @click="logout">退出登录</el-button>
        </div>
      </el-card>
    </div>
  </template>
  
  <script setup>
  import { computed } from 'vue'
  import { useRouter } from 'vue-router'
  import { useAuthStore } from '../../stores/auth'
  
  const router = useRouter()
  const auth = useAuthStore()
  const phone = computed(() => auth.user?.phone || auth.user?.account || '')
  
  function logout() {
    auth.logout()
    router.push('/auth/login')
  }
  </script>
  
  <style scoped>
  .card { border-radius: 14px; }
  .btns { display:flex; justify-content:flex-end; }
  </style>