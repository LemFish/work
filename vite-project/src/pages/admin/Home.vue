<template>
    <div>
      <h2>用户首页（占位）</h2>
      <p>当前角色：{{ auth.role }}</p >
      <pre>{{ auth.user }}</pre>
    </div>
  </template>
  
  <script setup>
  import { useAuthStore } from '../../stores/auth'
  const auth = useAuthStore()
  </script>