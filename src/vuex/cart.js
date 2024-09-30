export const cartModule = {
    state() {
        return {
            inCart: {}
        }
    },
    getters: {
        cartEntries(state) {
            return Object.entries(state.inCart)
        },
        itemsCount(state) {
            return Object.entries(state.inCart).length
        },
        totalCount(state) {
            return Object.values(state.inCart).reduce((sum, c) => sum + c, 0)
        },
        inCart(state) {
            return (itemId) => {
                return state.inCart[itemId] ?? 0
            }
        },
        totalSum(state, getters) {
            return Object.entries(state.inCart).reduce((sum, [id, count]) => {
                const price = getters.findInCatalog(id).price
                return sum + (price * count)
            }, 0)
        }
    },
    mutations: {
        setCount(state, { id, count }) {
            state.inCart[id] = count
        },
        increaseCount(state, { id, count }) {
            state.inCart[id] += count
        },
        deleteInCart(state, id) {
            delete state.inCart[id]
        }
    },
    actions: {
        addToCount({ commit, state }, { id, count }) {
            if (!state.inCart[id])
                commit('setCount', { id, count })
            else
                commit('increaseCount', { id, count })
        },
        updateCount({commit, state}, { id, count }) {
            if (count === 0) {
                commit('deleteInCart', id)
            }
            else {
                commit('setCount', { id, count })
            }
        }
    }
}