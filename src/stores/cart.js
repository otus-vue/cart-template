import { defineStore } from "pinia";
import { computed, reactive, watch } from "vue";
import { useCatalogStore } from "@/stores/catalog";

export const useCartStore = defineStore("cart", () => {
  const catalog = useCatalogStore();

  const cart = reactive(JSON.parse(localStorage.getItem("cart") || "{}")); // { id: count }

  function addToCart(itemId, count) {
    const countInCart = cart[itemId];
    if (!countInCart) {
      cart[itemId] = count;
    } else {
      cart[itemId] += count;
    }
  }

  function setToCart(itemId, count) {
    if (count <= 0) {
      delete cart[itemId];
    } else {
      cart[itemId] = count;
    }
  }

  const inCart = computed(() => (itemId) => {
    const countInCart = cart[itemId];
    return countInCart ?? 0;
  });

  const itemsInCart = computed(() =>
    Object.values(cart).reduce((sum, count) => sum + count, 0)
  );

  const idsInCart = computed(() => Object.keys(cart).length);

  const totalSum = computed(() =>
    Object.entries(cart).reduce((sum, [itemId, count]) => {
      const price = catalog.getItemPriceById(itemId);
      return sum + count * price;
    }, 0)
  );

  watch(cart, () => {
    localStorage.setItem("cart", JSON.stringify(cart));
  });

  return {
    cart,
    itemsInCart,
    idsInCart,
    addToCart,
    setToCart,
    inCart,
    totalSum,
  };
});
