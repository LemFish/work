function wait(ms) { return new Promise(r => setTimeout(r, ms)) }

const ITEMS = [
  { id: 'I2001', name: '清淡粥（软烂）', spec: '500ml', price: 12, category: '餐食', tags: ['清淡', '软烂'] },
  { id: 'I2002', name: '低糖酸奶', spec: '200g', price: 8, category: '餐食', tags: ['低糖', '冷藏'] },
  { id: 'I2003', name: '常备感冒药', spec: '1盒', price: 25, category: '药品', tags: ['常备'] },
  { id: 'I2004', name: '一次性口罩', spec: '10只', price: 9, category: '日用品', tags: ['防护'] },
]

export async function apiGetItems({ category = '', tag = '', keyword = '' } = {}) {
  await wait(200)
  return ITEMS.filter(it => {
    if (category && it.category !== category) return false
    if (tag && !it.tags.includes(tag)) return false
    if (keyword && !it.name.includes(keyword)) return false
    return true
  })
}

export async function apiGetItemDetail(id) {
  await wait(150)
  return ITEMS.find(x => x.id === id) || null
}