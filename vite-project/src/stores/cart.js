import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    item: null, // { id, name, price, tags, spec }
    qty: 1,
  }),
  actions: {
    setItem(item) {
      this.item = item
      this.qty = 1
    },
    setQty(qty) {
      this.qty = Math.max(1, Number(qty || 1))
    },
    clear() {
      this.item = null
      this.qty = 1
    }
  }
})