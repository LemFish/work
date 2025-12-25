<template>
    <div class="page">
      <el-card class="card" shadow="never">
        <template #header>
          <div class="header">
            <span class="title">注册</span>
          </div>
        </template>
  
        <el-form
          ref="formRef"
          :model="form"
          :rules="rules"
          label-position="top"
          size="large"
        >
          <el-form-item label="身份（Role（角色））" prop="role">
            <el-radio-group v-model="form.role" class="role-group">
              <el-radio-button label="user">用户</el-radio-button>
              <el-radio-button label="guardian">监管人</el-radio-button>
              <el-radio-button label="courier">配送员</el-radio-button>
              <el-radio-button label="admin">管理员（演示用）</el-radio-button>
            </el-radio-group>
          </el-form-item>
  
          <el-form-item label="姓名（可选）" prop="name">
            <el-input v-model.trim="form.name" placeholder="例如：张三" clearable />
          </el-form-item>
  
          <el-form-item :label="accountLabel" prop="account">
            <el-input
              v-model.trim="form.account"
              :placeholder="accountPlaceholder"
              clearable
            />
          </el-form-item>
  
          <el-form-item label="密码" prop="password">
            <el-input v-model.trim="form.password" type="password" placeholder="设置密码" show-password />
          </el-form-item>
  
          <el-button
            type="success"
            size="large"
            class="primary"
            :loading="loading"
            @click="onRegister"
          >
            注册
          </el-button>
  
          <div class="links">
            <el-link type="primary" :underline="false" @click="goLogin">已有账号？去登录</el-link>
          </div>
        </el-form>
      </el-card>
    </div>
  </template>
  
  <script setup>
  import { computed, reactive, ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { ElMessage } from 'element-plus'
  import { useAuthStore } from '../../stores/auth'
  import { isPhoneCN } from '../../utils/validators'
  
  const router = useRouter()
  const auth = useAuthStore()
  
  const formRef = ref(null)
  
  const form = reactive({
    role: 'user',
    name: '',
    account: '',
    password: ''
  })
  
  const loading = ref(false)
  
  const isPhoneRole = computed(() => form.role === 'user' || form.role === 'guardian')
  const accountLabel = computed(() => (isPhoneRole.value ? '手机号（必填）' : '账号'))
  const accountPlaceholder = computed(() => (isPhoneRole.value ? '请输入11位手机号（例如：138xxxxxxxx）' : '请输入账号'))
  
  const rules = computed(() => ({
    role: [{ required: true, message: '请选择身份', trigger: 'change' }],
    account: [
      { required: true, message: isPhoneRole.value ? '请输入手机号' : '请输入账号', trigger: 'blur' },
      {
        trigger: 'blur',
        validator: (_rule, value, callback) => {
          if (!isPhoneRole.value) return callback()
          if (!isPhoneCN(value)) return callback(new Error('用户/监管人注册账号必须是11位手机号'))
          callback()
        }
      }
    ],
    password: [
      { required: true, message: '请设置密码', trigger: 'blur' },
      { min: 4, message: '密码长度至少4位（演示）', trigger: 'blur' }
    ]
  }))
  
  async function onRegister() {
    if (!formRef.value) return
  
    const ok = await formRef.value.validate().catch(() => false)
    if (!ok) return
  
    loading.value = true
    try {
      await auth.register({ ...form })
      ElMessage.success('注册成功，请登录')
      router.push('/auth/login')
    } catch (e) {
      ElMessage.error(e?.message || '注册失败')
    } finally {
      loading.value = false
    }
  }
  
  function goLogin() {
    router.push('/auth/login')
  }
  </script>
  
  <style scoped>
  .page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
  }
  
  .card {
    width: min(560px, 96vw);
    border-radius: 16px;
  }
  
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  
  .title {
    font-size: 26px;
    font-weight: 700;
  }
  
  .role-group :deep(.el-radio-button__inner) {
    padding: 14px 16px;
    font-size: 18px;
  }
  
  .primary {
    width: 100%;
    margin-top: 8px;
  }
  
  .links {
    margin-top: 12px;
    text-align: center;
  }
  </style>