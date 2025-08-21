<template>
  <tr>
    <td>{{ item.id }}</td>
    <td>{{ item.title }}</td>
    <td>{{ item.price }}</td>
    <td>
      <input
        type="number"
        v-model.number="count"
      />
      {{ inCart }} в корзине
    </td>
    <td>{{ sum }}</td>
    <td>
      <button
        class="btn btn-primary"
        @click="addToCart"
      >
        В корзину
      </button>
    </td>
  </tr>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useCartStore } from '../stores/cart'

const cart = useCartStore()

const props = defineProps(['item'])

const count = ref(0)

const sum = computed(() => props.item.price * count.value)

const inCart = computed(() => cart.cart[props.item.id] ?? 0)

function addToCart() {
  cart.addToCart(props.item.id, count.value)
  count.value = 0
}
</script>
