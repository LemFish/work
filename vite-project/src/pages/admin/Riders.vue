<template>
  <div>
    <h2>配送员管理</h2>

    <el-card shadow="never" class="card" style="margin-bottom:12px">
      <div class="toolbar">
        <el-input
          v-model.trim="keyword"
          size="large"
          placeholder="搜索姓名/手机号"
          style="max-width:360px"
          clearable
        />
        <el-button type="primary" size="large" @click="openCreate">新增配送员</el-button>
        <el-button size="large" @click="load">查询</el-button>
      </div>
    </el-card>

    <el-table :data="list" size="large" border>
      <el-table-column prop="id" label="ID" width="120" />
      <el-table-column prop="name" label="姓名（Name（姓名））" />
      <el-table-column prop="phone" label="手机号（Phone（手机号））" width="160" />
      <el-table-column prop="status" label="状态（Status（状态））" width="110" />
      <el-table-column label="操作（Action（操作））" width="280">
        <template #default="{ row }">
          <el-button size="small" @click="openEdit(row)">编辑</el-button>
          <el-button size="small" type="warning" @click="toggle(row)">{{ row.status==='启用' ? '禁用' : '启用' }}</el-button>
          <el-button size="small" type="danger" @click="remove(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="dlg.open" :title="dlg.mode==='create' ? '新增配送员' : '编辑配送员'" width="520px">
      <el-form :model="dlg.form" label-position="top" size="large">
        <el-form-item label="姓名（Name（姓名））（可选）">
          <el-input v-model.trim="dlg.form.name" />
        </el-form-item>

        <el-form-item label="手机号（Phone（手机号））">
          <el-input v-model.trim="dlg.form.phone" placeholder="11位手机号（建议作为登录账号）" />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button size="large" @click="dlg.open=false">取消</el-button>
        <el-button size="large" type="primary" @click="save">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { apiCreateRider, apiDeleteRider, apiListRiders, apiUpdateRider } from '../../api/adminManage'

const keyword = ref('')
const list = ref([])

const phoneRe = /^1\d{10}$/

const dlg = reactive({
  open: false,
  mode: 'create',
  form: { id: '', name: '', phone: '' }
})

async function load() {
  list.value = await apiListRiders(keyword.value)
}

function openCreate() {
  dlg.mode = 'create'
  dlg.form = { id: '', name: '', phone: '' }
  dlg.open = true
}

function openEdit(row) {
  dlg.mode = 'edit'
  dlg.form = { ...row }
  dlg.open = true
}

async function save() {
  const phone = String(dlg.form.phone || '').trim()
  if (!phoneRe.test(phone)) return ElMessage.error('手机号必须为11位且以1开头')

  if (dlg.mode === 'create') {
    await apiCreateRider({ name: dlg.form.name, phone })
    ElMessage.success('已新增')
  } else {
    await apiUpdateRider(dlg.form.id, { name: dlg.form.name, phone })
    ElMessage.success('已保存')
  }

  dlg.open = false
  await load()
}

async function toggle(row) {
  await apiUpdateRider(row.id, { status: row.status === '启用' ? '禁用' : '启用' })
  await load()
}

async function remove(row) {
  await ElMessageBox.confirm(`确认删除配送员：${row.phone}？`, '提示', { type: 'warning' })
  await apiDeleteRider(row.id)
  ElMessage.success('已删除')
  await load()
}

onMounted(load)
</script>

<style scoped>
.card { border-radius: 14px; }
.toolbar { display:flex; gap: 12px; flex-wrap: wrap; align-items:center; }
</style>