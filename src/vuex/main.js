import { catalogModule } from "@/vuex/catalog";
import { createStore } from "vuex";
import { cartModule } from "@/vuex/cart";

export const store = createStore({
    modules: {
        catalog: catalogModule,
        cart: cartModule
    }
})