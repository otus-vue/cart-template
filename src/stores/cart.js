import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useCatalogStore } from './catalog'

export const useCartStore = defineStore('cart', () => {
  const catalog = useCatalogStore()

  const cart = ref({}) // item.id -> count

  function addToCart(itemId, count) {
    if (!cart.value[itemId]) {
      cart.value[itemId] = 0
    }

    cart.value[itemId] += count
  }

  function setCount(itemId, count) {
    if (count === 0) {
      delete cart.value[itemId]
    } else {
      cart.value[itemId] = count
    }
  }

  const itemIdCount = computed(() => Object.values(cart.value).length)
  const totalCount = computed(() =>
    Object.values(cart.value).reduce((sum, c) => sum + c, 0)
  )

  const totalSum = computed(() =>
    Object.entries(cart.value).reduce((sum, [itemId, count]) => {
      return sum + count * catalog.getPrice(itemId)
    }, 0)
  )

  const cartRows = computed(() => Object.entries(cart.value))

  return {
    cart,
    addToCart,
    setCount,
    itemIdCount,
    totalCount,
    totalSum,
    cartRows,
  }
})
