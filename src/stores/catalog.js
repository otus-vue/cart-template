import { defineStore } from "pinia";
import { computed, reactive, ref } from "vue";

export const useCatalogStore = defineStore('catalog',
    () => {
        const catalog = reactive([])

        const isEmptyCatalog = computed(() => catalog.length === 0)

        const isLoading = ref(false)

        async function loadCatalog() {
            isLoading.value = true
            return new Promise((resolve) => {
                setTimeout(() => resolve([
                    {
                        id: 1,
                        title: 'Vanilla JS',
                        price: 100
                    },
                    {
                        id: 2,
                        title: 'NodeJS',
                        price: 234
                    },
                    {
                        id: 3,
                        title: 'VueJS',
                        price: 689
                    }
                ]), 600)
            }).then((data) => {
                catalog.length = 0
                catalog.push(...data)
                isLoading.value = false
            })
        }

        function findItem(itemId) {
            return catalog.find(item => item.id === itemId)
        }

        return {catalog, isEmptyCatalog, isLoading, loadCatalog, findItem}
    })