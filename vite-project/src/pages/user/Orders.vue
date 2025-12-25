<template>
    <div>
        <h2>我的订单</h2>

        <el-alert v-if="!elderPhone" title="未找到老人手机号：请先在“确认订单”页填写老人手机号，或使用手机号作为登录账号。" type="warning" show-icon
            :closable="false" style="margin-bottom:12px" />

        <el-card v-for="o in orders" :key="o.id" class="card" shadow="never" @click="goDetail(o.id)">
            <div class="row">
                <div class="left">
                    <div class="id">订单号：{{ o.id }}</div>
                    <div class="meta">手机号：{{ o.elderPhone }}</div>
                    <div class="meta">内容：{{ o.itemsText }}</div>
                    <div class="meta">地址：{{ o.address }}</div>
                </div>

                <div class="right">
                    <el-tag size="large">{{ o.status }}</el-tag>
                    <div class="price">￥{{ o.amount }}</div>
                </div>
            </div>
        </el-card>

        <el-empty v-if="orders.length === 0" description="暂无订单（或手机号不匹配）" />
    </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { apiGetMyOrders } from '../../api/order'

const router = useRouter()
const auth = useAuthStore()
const orders = ref([])

// 关键：订单是按 elderPhone 过滤的
const elderPhone = computed(() => {
    // 你当前项目里我默认“账号=手机号”，但也做了兜底
    return auth.user?.phone || auth.user?.account || localStorage.getItem('elderPhone') || ''
})

async function reload() {
    orders.value = await apiGetMyOrders(elderPhone.value)
}

function goDetail(id) {
    router.push(`/user/orders/${id}`)
}

onMounted(reload)
</script>

<style scoped>
.card {
    margin-bottom: 12px;
    border-radius: 14px;
    cursor: pointer;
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
    flex-direction: column;
    align-items: flex-end;
    gap: 10px;
}

.price {
    font-size: 18px;
    font-weight: 900;
}
</style>