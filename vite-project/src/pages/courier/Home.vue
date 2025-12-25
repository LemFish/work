<template>
  <div>
    <h2>配送首页</h2>

    <el-card v-for="o in list" :key="o.id" shadow="never" class="item">
      <div class="row">
        <div>
          <div class="id">订单号：{{ o.id }}</div>
          <div class="meta">地址：{{ o.address }}</div>
          <div class="meta">内容：{{ o.itemsText }}</div>
          <div class="meta">状态：<el-tag size="large">{{ o.status }}</el-tag></div>
        </div>

        <div class="right">
          <el-button v-if="o.status === '待接单'" type="primary" size="large" @click="start(o.id)">开始配送</el-button>
          <el-button v-if="o.status === '配送中'" type="success" size="large" @click="finish(o.id)">完成签收</el-button>
        </div>
      </div>
    </el-card>

    <el-empty v-if="list.length === 0" description="暂无待配送订单" />
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { apiGetAllOrders, apiStartDelivery, apiSignOrder } from '../../api/order'

const list = ref([])

async function load() {
  const all = await apiGetAllOrders()
  list.value = all.filter(o => o.status === '待接单' || o.status === '配送中')
}

async function start(id) {
  await apiStartDelivery(id)
  ElMessage.success('已开始配送')
  await load()
}

async function finish(id) {
  await apiSignOrder(id, { method: '代签收', signerName: '监管人/家属' })
  ElMessage.success('已完成')
  await load()
}

onMounted(load)
</script>

<style scoped>
.item {
  border-radius: 14px;
  margin-bottom: 12px;
}

.row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.id {
  font-weight: 900;
  margin-bottom: 6px;
}

.meta {
  color: #6b7280;
  margin-bottom: 4px;
}

.right {
  display: flex;
  align-items: flex-start;
}
</style>