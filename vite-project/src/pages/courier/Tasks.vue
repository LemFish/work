<template>
    <div>
        <h2>配送任务</h2>

        <el-card v-for="t in tasks" :key="t.id" class="card" shadow="never">
            <div class="row">
                <div class="left">
                    <div class="id">订单号：{{ t.id }}</div>
                    <div class="meta">老人手机号：{{ t.elderPhone }}</div>
                    <div class="meta">内容：{{ t.itemsText }}</div>
                    <div class="meta">地址：{{ t.address }}</div>
                </div>

                <div class="right">
                    <el-tag size="large">{{ t.status }}</el-tag>

                    <div class="btns">
                        <el-button size="large" type="primary" :disabled="t.status !== '待接单'"
                            @click="accept(t.id)">接单</el-button>
                        <el-button size="large" type="warning" :disabled="t.status !== '已接单'"
                            @click="begin(t.id)">开始配送</el-button>
                        <el-button size="large" :disabled="t.status !== '配送中'" @click="report(t.id)">上报位置</el-button>
                        <el-button size="large" type="success" :disabled="t.status !== '配送中'"
                            @click="sign(t.id)">签收完成</el-button>
                    </div>
                </div>
            </div>
        </el-card>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { apiGetCourierTasks, apiAcceptTask, apiBeginDelivery, apiReportLocation, apiCompleteWithSign } from '../../api/courier'

const tasks = ref([])

async function reload() {
    tasks.value = await apiGetCourierTasks()
}

async function accept(id) {
    await apiAcceptTask(id)
    ElMessage.success('已接单（状态=已接单）')
    await reload()
}

async function begin(id) {
    await apiBeginDelivery(id)
    ElMessage.success('已开始配送（状态=配送中）')
    await reload()
}

async function report(id) {
    // 这里用随机点模拟“实时轨迹上报”
    const lat = 39.90 + Math.random() * 0.01
    const lng = 116.39 + Math.random() * 0.01
    await apiReportLocation(id, { lat, lng, note: '上报位置' })
    ElMessage.success('已上报位置（轨迹点增加）')
    await reload()
}

async function sign(id) {
    const { value } = await ElMessageBox.prompt('请输入签收人姓名（Signer（签收人））', '签收', {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        inputPlaceholder: '例如：老人本人/家属',
    }).catch(() => ({ value: '' }))

    await apiCompleteWithSign(id, { method: '本人/代签（占位）', signerName: value || '老人' })
    ElMessage.success('已签收完成（状态=已完成）')
    await reload()
}

onMounted(reload)
</script>

<style scoped>
.card {
    margin-bottom: 12px;
    border-radius: 14px;
}

.row {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    align-items: flex-start;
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

.btns {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    justify-content: flex-end;
}
</style>