<template>
    <div>
        <h2>订单详情</h2>

        <el-card shadow="never" class="card" v-if="order">
            <el-descriptions :column="1" size="large" border>
                <el-descriptions-item label="订单号">{{ order.id }}</el-descriptions-item>
                <el-descriptions-item label="老人手机号（elderPhone（老人手机号））">{{ order.elderPhone }}</el-descriptions-item>
                <el-descriptions-item label="内容">{{ order.itemsText }}</el-descriptions-item>
                <el-descriptions-item label="金额">￥{{ order.amount }}</el-descriptions-item>
                <el-descriptions-item label="状态">
                    <el-tag size="large">{{ order.status }}</el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="配送地址（Address（地址））">{{ order.address }}</el-descriptions-item>
                <el-descriptions-item label="特殊需求（Special Need（特殊需求））">{{ order.specialNeed || '无'
                    }}</el-descriptions-item>
                <el-descriptions-item label="预计送达（ETA（预计到达时间））">{{ order.etaMinutes }} 分钟（占位）</el-descriptions-item>
                <el-descriptions-item label="签收（Sign（签收））">
                    <span v-if="order.sign?.signed">
                        已签收（{{ order.sign.method }} / {{ order.sign.signerName }} / {{ order.sign.signedAt }}）
                    </span>
                    <span v-else>未签收</span>
                </el-descriptions-item>
            </el-descriptions>

            <el-divider />

            <h3>配送轨迹（Tracking（轨迹））占位</h3>
            <el-timeline v-if="(order.trackingPoints || []).length">
                <el-timeline-item v-for="(p, idx) in order.trackingPoints" :key="idx" :timestamp="p.t">
                    {{ p.note }}（lat={{ p.lat }}, lng={{ p.lng }}）
                </el-timeline-item>
            </el-timeline>
            <el-empty v-else description="暂无轨迹：配送员开始配送并上报位置后，这里会出现轨迹点" />
        </el-card>

        <el-empty v-else description="订单不存在或加载中…" />
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { apiGetOrderDetail } from '../../api/order'

const route = useRoute()
const order = ref(null)

onMounted(async () => {
    order.value = await apiGetOrderDetail(route.params.id)
})
</script>

<style scoped>
.card {
    border-radius: 14px;
}
</style>