<template>
    <div class="aside">
      <div class="brand">{{ brand }}</div>
  
      <el-menu class="menu" :default-active="activePath" router>
        <el-menu-item v-for="it in items" :key="it.path" :index="it.path">
          <el-icon v-if="iconComp(it.icon)">
            <component :is="iconComp(it.icon)" />
          </el-icon>
          <span>{{ it.title }}</span>
        </el-menu-item>
      </el-menu>
    </div>
  </template>
  
  <script setup>
  import { computed } from 'vue'
  import { useRoute } from 'vue-router'
  
  import { House, User, List, Van, Tickets, Clock } from '@element-plus/icons-vue'
  
  const props = defineProps({
    brand: { type: String, required: true },
    items: { type: Array, required: true },
  })
  
  const route = useRoute()
  const activePath = computed(() => route.path)
  
  const ICONS = { House, User, List, Van, Tickets, Clock }
  
  function iconComp(name) {
    return name ? ICONS[name] : null
  }
  </script>
  
  <style scoped>
  .aside {
    width: 240px;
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
  .menu { border-right: none; }
  </style>