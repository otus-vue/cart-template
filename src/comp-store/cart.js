import { computed, ref } from 'vue'

import * as catalog from './catalog'

export const cart = ref({}) // item.id -> count

export function addToCart(itemId, count) {
  if (!cart.value[itemId]) {
    cart.value[itemId] = 0
  }

  cart.value[itemId] += count
}
export function setCount(itemId, count) {
  if (count === 0) {
    delete cart.value[itemId]
  } else {
    cart.value[itemId] = count
  }
}

export const itemIdCount = computed(() => Object.values(cart.value).length)
export const totalCount = computed(() =>
  Object.values(cart.value).reduce((sum, c) => sum + c, 0)
)

export const totalSum = computed(() =>
  Object.entries(cart.value).reduce((sum, [itemId, count]) => {
    return sum + count * catalog.getPrice(itemId)
  }, 0)
)

export const cartRows = computed(() => Object.entries(cart.value))
