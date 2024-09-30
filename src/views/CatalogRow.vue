<template>
  <tr>
    <td>{{ item.id }}</td>
    <td>{{ item.title }}</td>
    <td>{{ item.price }}</td>
    <td>
      <input type="number" v-model.number="count" />
      {{ inCart }} в корзине
    </td>
    <td>{{ sum }}</td>
    <td>
      <button class="btn btn-primary" @click="addToCart">
        В корзину
      </button>
    </td>
  </tr>
</template>

<script setup>
import { computed, ref } from "vue";
import { useCartStore } from "@/stores/cart";

const props = defineProps(['item'])

const count = ref(0)

const sum = computed(() => props.item.price * count.value)

const cartStore = useCartStore()

const inCart = computed(() => cartStore.inCart(props.item.id))

function addToCart() {
  cartStore.addToCount({ id: props.item.id, count: count.value })
  count.value = 0
}
</script>
