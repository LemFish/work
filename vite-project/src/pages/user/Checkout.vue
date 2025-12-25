<template>
    <div>
      <h2>确认订单</h2>
  
      <el-alert
        title="当前不做支付：提交后直接生成订单并进入待接单。"
        type="info"
        show-icon
        :closable="false"
        style="margin-bottom:12px"
      />
  
      <el-card shadow="never" class="card">
        <div v-if="!cart.item">
          <el-empty description="你还没有选择物品，请先去物品列表加入订单" />
          <el-button size="large" type="primary" @click="goItems">去选择物品</el-button>
        </div>
  
        <div v-else>
          <div class="line"><b>物品：</b>{{ cart.item.name }}（{{ cart.item.spec }}）</div>
  
          <div class="line">
            <b>数量：</b>
            <el-input-number v-model="cart.qty" :min="1" size="large" />
          </div>
  
          <div class="line"><b>金额：</b>￥{{ total }}</div>
  
          <el-divider />
  
          <el-form :model="form" label-position="top" size="large">
            <el-form-item label="老人手机号（elderPhone（老人手机号））">
              <el-input :model-value="elderPhone"  />
            </el-form-item>
  
            <el-form-item label="配送地址（Address（地址））">
              <el-input v-model.trim="form.address" placeholder="例如：社区1号楼 2单元 301" />
            </el-form-item>
  
            <el-form-item label="特殊需求（Special Need（特殊需求））">
              <el-input v-model.trim="form.specialNeed" placeholder="例如：冷藏/指定送达时间/少盐" />
            </el-form-item>
  
            <el-form-item label="预计送达（ETA（预计到达时间））分钟（占位）">
              <el-input-number v-model="form.etaMinutes" :min="10" :max="120" size="large" />
            </el-form-item>
  
            <el-button type="primary" size="large" :loading="loading" @click="submit">
              提交订单
            </el-button>
          </el-form>
        </div>
      </el-card>
    </div>
  </template>
  
  <script setup>
  import { computed, reactive, ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { ElMessage } from 'element-plus'
  import { useCartStore } from '../../stores/cart'
  import { useAuthStore } from '../../stores/auth'
  import { apiCreateOrder } from '../../api/order'
  
  const router = useRouter()
  const cart = useCartStore()
  const auth = useAuthStore()
  
  const loading = ref(false)
  
  const elderPhone = computed(() => auth.user?.phone || auth.user?.account || '')
  
  const total = computed(() => {
    if (!cart.item) return 0
    return cart.item.price * cart.qty
  })
  
  const form = reactive({
    address: '',
    specialNeed: '',
    etaMinutes: 40,
  })
  
  function goItems() {
    router.push('/user/home')
  }
  
  async function submit() {
    if (!cart.item) return
  
    if (!elderPhone.value) {
      ElMessage.error('当前登录用户缺少手机号，请重新登录（用户端必须手机号登录）')
      return
    }
  
    if (!form.address) {
      ElMessage.warning('请填写配送地址')
      return
    }
  
    loading.value = true
    try {
      const order = await apiCreateOrder({
        elderPhone: elderPhone.value,
        shop: '社区自营（占位）',
        itemsText: `${cart.item.name}×${cart.qty}`,
        amount: total.value,
        address: form.address,
        specialNeed: form.specialNeed,
        etaMinutes: form.etaMinutes
      })
  
      cart.clear()
      ElMessage.success(`下单成功，订单号：${order.id}`)
  
      // 可选：给监管人查询页作为“上次查询手机号”的默认值
      localStorage.setItem('elderPhone', elderPhone.value)
  
      router.push('/user/orders')
    } finally {
      loading.value = false
    }
  }
  </script>
  
  <style scoped>
  .card { border-radius: 14px; }
  .line { margin-bottom: 10px; font-size: 18px; }
  </style>