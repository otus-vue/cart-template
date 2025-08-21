import { onBeforeMount, ref } from 'vue'

export function useCatalog() {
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
      }, Math.random() * 1000)
    })
  }

  onBeforeMount(() => loadCatalog().then((data) => (catalog.value = data)))

  return { catalog, isLoading, loadCatalog }
}
