<template>
  <div class="page">
    <el-card class="card" shadow="never">
      <template #header>
        <div class="header">
          <span class="title">登录</span>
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
            <el-radio-button label="admin">管理员</el-radio-button>
          </el-radio-group>
        </el-form-item>

        <el-form-item :label="accountLabel" prop="account">
          <el-input
            v-model.trim="form.account"
            :placeholder="accountPlaceholder"
            clearable
          />
        </el-form-item>

        <el-form-item label="密码" prop="password">
          <el-input
            v-model.trim="form.password"
            type="password"
            placeholder="请输入密码"
            show-password
          />
        </el-form-item>

        <el-button
          type="primary"
          size="large"
          class="primary"
          :loading="loading"
          @click="onLogin"
        >
          登录
        </el-button>

        <div class="links">
          <el-link type="primary" :underline="false" @click="goRegister">没有账号？去注册</el-link>
        </div>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '../../stores/auth'
import { roleHome } from '../../router/guards'
import { isPhoneCN } from '../../utils/validators'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const formRef = ref(null)

const form = reactive({
  role: 'user',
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
        if (!isPhoneCN(value)) return callback(new Error('用户/监管人必须使用11位手机号登录'))
        callback()
      }
    }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 4, message: '密码长度至少4位（演示）', trigger: 'blur' }
  ]
}))

function pickRedirectOrHome() {
  const redirect = route.query.redirect
  const home = roleHome[auth.role] || '/403'

  // 只允许跳回“本角色”域下的页面，避免跨角色 redirect（安全 + 逻辑一致）
  if (typeof redirect === 'string' && redirect.startsWith(`/${auth.role}/`)) {
    return redirect
  }
  return home
}

async function onLogin() {
  if (!formRef.value) return

  const ok = await formRef.value.validate().catch(() => false)
  if (!ok) return

  loading.value = true
  try {
    await auth.login({ ...form })
    router.push(pickRedirectOrHome())
  } catch (e) {
    ElMessage.error(e?.message || '登录失败')
  } finally {
    loading.value = false
  }
}

function goRegister() {
  router.push('/auth/register')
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