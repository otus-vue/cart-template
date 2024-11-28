<template>
  <tr>
    <td>{{ item.id }}</td>
    <td>{{ item.title }}</td>
    <td>{{ item.price }}</td>
    <td>
      <input type="number" v-model="count" />
      {{ inCartCount }} в корзине
    </td>
    <td>{{ sum }}</td>
    <td>
      <button class="btn btn-primary" @click="addToCartHandler">
        В корзину
      </button>
    </td>
  </tr>
</template>

<script setup>
import { computed, ref } from "vue";
import { useCartStore } from "@/stores/cart";

let cart = useCartStore();


const props = defineProps(['item'])
const count = ref(0)

const inCartCount = cart.inCart(props.item.id)

const sum = computed(() => props.item.price * count.value)

function addToCartHandler() {
  cart.addToCart(props.item.id, count.value)
  count.value = 0
}
</script>
