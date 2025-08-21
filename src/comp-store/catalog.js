import { ref } from 'vue'

export const isLoading = ref(false)
export const catalog = ref([])

export async function loadCatalog() {
  return new Promise((resolve) => {
    isLoading.value = true
    setTimeout(() => {
      isLoading.value = false
      resolve([
        {
          id: 'js',
          title: 'Javascript',
          price: 99,
        },
        {
          id: 'nodejs',
          title: 'Node JS',
          price: 234,
        },
        {
          id: 'vue',
          title: 'Vue JS',
          price: 9874,
        },
      ])
    }, 0)
  })
}

export function getPrice(itemId) {
  return findItem(itemId)?.price ?? 0
}
export function findItem(itemId) {
  return catalog.value.find((i) => i.id === itemId)
}
