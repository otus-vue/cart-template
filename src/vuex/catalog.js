export const catalogModule = {
    state() {
        return {
            items: []
        }
    },
    getters: {
      findInCatalog(state) {
          return (itemId) => {
              return state.items.find(i => i.id === itemId)
          }
      }
    },
    mutations: {
      setItems(store, items) {
          store.items = items
      }
    },
    actions: {
        async loadData(context) {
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

            context.commit('setItems', fromServer)
        }
    }
}