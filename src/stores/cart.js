import { defineStore } from "pinia";
import { computed, reactive } from "vue";
import { useCatalogStore } from "@/stores/catalog";

export const useCartStore = defineStore('cart', () => {
    const catalog = useCatalogStore()

    const cartState = reactive({
        inCart: {} // itemId -> count
    })

    const itemsInCart = computed(() => Object.keys(cartState.inCart).length)
    const totalInCart = computed(() =>
        Object.values(cartState.inCart).reduce((sum, c) => sum + c, 0)
    )

    const inCart = (itemId) => cartState.inCart[itemId] ?? 0

    const totalSum = computed(() =>
        Object.entries(cartState.inCart).map(([itemId, count]) =>
            catalog.findItem(+itemId).price * count
        ).reduce((sum, v) => sum + v, 0)
    )

    function addToCart(id, count) {
        const exists = !!cartState.inCart[id]

        if (exists) {
            cartState.inCart[id] += count
        } else {
            cartState.inCart[id] = count
        }
    }

    function setCountInCart(id, count) {
        if (count === 0)
            delete cartState.inCart[id]
        else
            cartState.inCart[id] = count
    }

    return { cartState, itemsInCart, totalInCart, inCart, totalSum, addToCart, setCountInCart }
})
