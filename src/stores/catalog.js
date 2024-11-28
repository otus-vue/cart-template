import { defineStore } from "pinia";
import { ref } from "vue";

export const useCatalogStore = defineStore('catalog', () => {
    const isLoading = ref(false)
    const catalog = ref([])

    async function loadCatalog() {
        isLoading.value = true;

        return new Promise(resolve => {
            setTimeout(() => {
                catalog.value = [
                    {
                        id: 'js',
                        title: 'Javascript',
                        price: 100,
                    },
                    {
                        id: 'nodejs',
                        title: 'NodeJS',
                        price: 234,
                    },
                    {
                        id: 'vuejs',
                        title: 'VueJS',
                        price: 9874,
                    }
                ]
                isLoading.value = false;
                resolve()
            }, 0)
        })
    }

    function getItemById(id) {
        return catalog.value.find(item => item.id === id)
    }

    function getItemPriceById(id) {
        return catalog.value.find(item => item.id === id)?.price ?? 0
    }

    return {isLoading, catalog, loadCatalog, getItemById, getItemPriceById}
})