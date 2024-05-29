<template>
  <tr>
    <td>{{ item.id }}</td>
    <td>{{ item.title }}</td>
    <td>{{ item.price }}</td>
    <td>
      <input type="number"
             v-model="count"
             @blur="setCount" />
    </td>
    <td>{{ sum }}</td>
    <td>
      <button class="btn btn-danger"
              @click="cart.setCountInCart(props.itemId, 0)">
        Удалить
      </button>
    </td>
  </tr>
</template>

<script setup>
import { computed, ref } from "vue";
import { useCatalogStore } from "@/stores/catalog";
import { useCartStore } from "@/stores/cart";
import { storeToRefs } from "pinia";

const catalog = useCatalogStore()
const cart = useCartStore()


const props = defineProps(['itemId'])

const item = catalog.findItem(+props.itemId)

const count = ref(cart.inCart(props.itemId))

const sum = computed(() => item.price * cart.inCart(props.itemId))

function setCount() {
  cart.setCountInCart(props.itemId, count.value)
}
</script>
