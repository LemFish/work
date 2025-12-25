<template>
  <div>
    <h2>订单管理</h2>

    <el-table :data="orders" style="width: 100%" border>
      <el-table-column prop="id" label="订单号" width="120" />
      <el-table-column prop="shop" label="商家" />
      <el-table-column prop="items" label="内容" />
      <el-table-column prop="price" label="金额" width="100" />
      <el-table-column prop="status" label="状态" width="120" />

      <el-table-column label="操作" width="260">
        <template #default="{ row }">
          <el-button size="large" @click="setStatus(row.id, '待接单')">待接单</el-button>
          <el-button size="large" type="warning" @click="setStatus(row.id, '配送中')">配送中</el-button>
          <el-button size="large" type="success" @click="setStatus(row.id, '已完成')">完成</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { apiGetAllOrders, apiUpdateOrderStatus } from '../../api/order'

const orders = ref([])

async function reload() {
  orders.value = await apiGetAllOrders()
}

async function setStatus(id, status) {
  await apiUpdateOrderStatus(id, status)
  ElMessage.success('已更新状态')
  await reload()
}

onMounted(reload)
</script>