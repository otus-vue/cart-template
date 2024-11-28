<template>
  <tr>
    <td>{{ item.id }}</td>
    <td>{{ item.title }}</td>
    <td>{{ item.price }}</td>
    <td>
      <input type="number" :value="count" @keyup.enter="setCount" @blur="setCount" />
    </td>
    <td>{{ sum }}</td>
    <td>
      <button class="btn btn-danger" @click="cartStore.setToCart(item.id, 0)">
        Удалить
      </button>
    </td>
  </tr>
</template>

<script setup>
import { computed } from "vue";
import { useCatalogStore } from "@/stores/catalog";
import { useCartStore } from "@/stores/cart";

const catalogStore = useCatalogStore();
const cartStore = useCartStore();

const props = defineProps(['itemId', 'count'])

const item = catalogStore.getItemById(props.itemId);

const sum = computed(() => props.count * item.price);

function setCount(event) {
  const count = +event.target.value;
  cartStore.setToCart(props.itemId, count);
}

cartStore.$subscribe((mutation, state) => {
  console.log(mutation, state);
})
</script>
