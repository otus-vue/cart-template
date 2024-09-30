import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { useCatalogStore } from "@/stores/catalog";

export const useCartStore = defineStore('cart', () => {
    const catalogStore = useCatalogStore()

    const itemsInCart = ref({})

    const cartEntries = computed(() => {
        return Object.entries(itemsInCart.value)
    })
    const itemsCount = computed(() => {
        return Object.entries(itemsInCart.value).length
    })
    const totalCount = computed(() => {
        return Object.values(itemsInCart.value).reduce((sum, c) => sum + c, 0)
    })

    const inCart = computed(() => {
        return (itemId) => {
            return itemsInCart.value[itemId] ?? 0
        }
    })

    const totalSum = computed(() => {
        return Object.entries(itemsInCart.value).reduce((sum, [id, count]) => {
            const price = catalogStore.findInCatalog(id).price
            return sum + (price * count)
        }, 0)
    })

    function addToCount( { id, count }) {
        if (!itemsInCart.value[id])
            itemsInCart.value[id] = count
        else
            itemsInCart.value[id] += count
    }

    function updateCount({ id, count }) {
        if (count === 0) {
            delete itemsInCart.value[id]
        }
        else {
            itemsInCart.value[id] = count
        }
    }

    return { itemsInCart, cartEntries, itemsCount, totalCount,
        inCart, totalSum, addToCount, updateCount }
})