import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCatalogStore = defineStore('catalog', () => {
  const isLoading = ref(false)
  const catalog = ref([])

  async function loadCatalog() {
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

  function getPrice(itemId) {
    return findItem(itemId)?.price ?? 0
  }

  function findItem(itemId) {
    return catalog.value.find((i) => i.id === itemId)
  }

  return { isLoading, catalog, loadCatalog, getPrice, findItem }
})
