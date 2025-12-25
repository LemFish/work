<template>
  <div>
    <h2>物品列表</h2>

    <el-card shadow="never" class="filter">
      <el-form :inline="true" size="large">
        <el-form-item label="分类（Category（分类））">
          <el-select v-model="q.category" placeholder="全部" clearable style="width: 160px">
            <el-option label="餐食" value="餐食" />
            <el-option label="药品" value="药品" />
            <el-option label="日用品" value="日用品" />
          </el-select>
        </el-form-item>

        <el-form-item label="标签（Tag（标签））">
          <el-select v-model="q.tag" placeholder="全部" clearable style="width: 180px">
            <el-option label="清淡" value="清淡" />
            <el-option label="软烂" value="软烂" />
            <el-option label="低糖" value="低糖" />
            <el-option label="冷藏" value="冷藏" />
          </el-select>
        </el-form-item>

        <el-form-item label="关键词">
          <el-input v-model.trim="q.keyword" placeholder="例如：粥/药" style="width: 220px" clearable />
        </el-form-item>

        <el-button type="primary" @click="load">查询</el-button>
      </el-form>
    </el-card>

    <el-row :gutter="12">
      <el-col :span="24" v-for="it in items" :key="it.id">
        <el-card shadow="never" class="item">
          <div class="row">
            <div class="left">
              <div class="name">{{ it.name }}</div>
              <div class="meta">规格：{{ it.spec }} ｜ 分类：{{ it.category }}</div>
              <div class="tags">
                <el-tag v-for="t in it.tags" :key="t" size="large" style="margin-right:8px">{{ t }}</el-tag>
              </div>
            </div>

            <div class="right">
              <div class="price">￥{{ it.price }}</div>
              <el-button size="large" @click="openDetail(it)">查看详情</el-button>
              <el-button size="large" type="primary" @click="addToOrder(it)">加入订单</el-button>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-dialog v-model="dlg.visible" title="物品详情" width="560px">
      <div v-if="dlg.item">
        <p><b>名称：</b>{{ dlg.item.name }}</p>
        <p><b>规格：</b>{{ dlg.item.spec }}</p>
        <p><b>分类：</b>{{ dlg.item.category }}</p>
        <p><b>价格：</b>￥{{ dlg.item.price }}</p>
        <p><b>标签：</b>
          <el-tag v-for="t in dlg.item.tags" :key="t" size="large" style="margin-right:8px">{{ t }}</el-tag>
        </p>
      </div>

      <template #footer>
        <el-button size="large" @click="dlg.visible = false">关闭</el-button>
        <el-button size="large" type="primary" @click="addToOrder(dlg.item)">加入订单</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { apiGetItems } from '../../api/item'
import { useCartStore } from '../../stores/cart'

const router = useRouter()
const cart = useCartStore()

const q = reactive({ category: '', tag: '', keyword: '' })
const items = ref([])

const dlg = reactive({ visible: false, item: null })

async function load() {
  items.value = await apiGetItems(q)
}

function openDetail(it) {
  dlg.item = it
  dlg.visible = true
}

function addToOrder(it) {
  if (!it) return
  cart.setItem(it)
  ElMessage.success('已加入订单，请确认地址与需求')
  dlg.visible = false
  router.push('/user/checkout')
}

onMounted(load)
</script>

<style scoped>
.filter {
  margin-bottom: 12px;
  border-radius: 14px;
}

.item {
  margin-bottom: 12px;
  border-radius: 14px;
}

.row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.name {
  font-size: 20px;
  font-weight: 900;
  margin-bottom: 6px;
}

.meta {
  color: #6b7280;
  margin-bottom: 8px;
}

.price {
  font-size: 20px;
  font-weight: 900;
  margin-bottom: 10px;
  text-align: right;
}

.right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
}
</style>