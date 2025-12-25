<template>
    <div>
        <h2>订单监管（输入老人手机号查询）</h2>

        <el-card shadow="never" class="card">
            <el-form :inline="true" size="large">
                <el-form-item label="老人手机号（elderPhone（老人手机号））">
                    <el-input v-model.trim="elderPhone" placeholder="例如：13800000001" style="width:260px" clearable />
                </el-form-item>
                <el-button type="primary" @click="search">查询</el-button>
            </el-form>
        </el-card>

        <el-card v-for="o in orders" :key="o.id" class="order" shadow="never" @click="goDetail(o.id)">
            <div class="row">
                <div>
                    <div class="id">订单号：{{ o.id }}</div>
                    <div class="meta">手机号：{{ o.elderPhone }}</div>
                    <div class="meta">内容：{{ o.itemsText }}</div>
                </div>
                <div class="right">
                    <el-tag size="large">{{ o.status }}</el-tag>
                    <div class="price">￥{{ o.amount }}</div>
                </div>
            </div>
        </el-card>

        <el-empty v-if="orders.length === 0" description="暂无数据（请先输入手机号查询）" />
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { apiGetOrdersByElderPhone } from '../../api/order'
import { ElMessage } from 'element-plus'

const router = useRouter()
const elderPhone = ref('')
const orders = ref([])

async function search() {
    if (!elderPhone.value) {
        ElMessage.warning('请输入老人手机号')
        return
    }
    orders.value = await apiGetOrdersByElderPhone(elderPhone.value)
}

function goDetail(id) {
    router.push(`/guardian/orders/${id}`)
}
</script>

<style scoped>
.card {
    border-radius: 14px;
    margin-bottom: 12px;
}

.order {
    border-radius: 14px;
    margin-bottom: 12px;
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