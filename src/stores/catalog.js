import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useCatalogStore = defineStore('catalog', () => {
    const items = ref([])

    async function loadCatalog() {
        const data = [
            {
                id: 'js',
                title: 'Vanilla JS',
                price: 100
            },
            {
                id: 'nodejs',
                title: 'NodeJS',
                price: 234
            },
            {
                id: 'vuejs',
                title: 'VueJS',
                price: 987
            }]

        const fromServer = await new Promise((resolve) => {
            setTimeout(() => {
                resolve(data)
            }, 300)
        })

        items.value = fromServer
    }

    const findInCatalog = computed(() => {
        return (itemId) => {
            return items.value.find(i => i.id === itemId)
        }
    })

    return { items, loadCatalog, findInCatalog }
})