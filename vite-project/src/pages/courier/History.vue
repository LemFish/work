<template>
    <div>
      <h2>历史记录</h2>
  
      <el-card v-for="o in list" :key="o.id" shadow="never" class="item">
        <div class="id">订单号：{{ o.id }}</div>
        <div class="meta">地址：{{ o.address }}</div>
        <div class="meta">内容：{{ o.itemsText }}</div>
        <div class="meta">状态：<el-tag size="large">{{ o.status }}</el-tag></div>
      </el-card>
  
      <el-empty v-if="list.length===0" description="暂无历史订单" />
    </div>
  </template>
  
  <script setup>
  import { onMounted, ref } from 'vue'
  import { apiGetAllOrders } from '../../api/order'
  
  const list = ref([])
  
  onMounted(async () => {
    const all = await apiGetAllOrders()
    list.value = all.filter(o => o.status === '已完成')
  })
  </script>
  
  <style scoped>
  .item { border-radius: 14px; margin-bottom: 12px; }
  .id { font-weight: 900; margin-bottom: 6px; }
  .meta { color:#6b7280; margin-bottom: 4px; }
  </style>