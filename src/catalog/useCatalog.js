import { onBeforeMount, onMounted, ref } from "vue";

export function useCatalog() {
    const isLoading = ref(false)
    const catalog = ref([])

    async function loadCatalog() {
        isLoading.value = true;

        return new Promise(resolve => {
            setTimeout(() => {
                resolve([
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
                ])
                isLoading.value = false;
            }, Math.random() * 1000)
        })
    }

    onBeforeMount(() => {
        loadCatalog().then(data => catalog.value = data)
    })

    return { isLoading, catalog }
}