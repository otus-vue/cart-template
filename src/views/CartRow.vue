<template>
  <tr>
    <td>{{ item.id }}</td>
    <td>{{ item.title }}</td>
    <td>{{ item.price }}</td>
    <td>
      <input
        type="number"
        :value="count"
        @blur="setCount($event.target.value)"
        @keyup.enter="setCount($event.target.value)"
      />
    </td>
    <td>{{ sum }}</td>
    <td>
      <button
        class="btn btn-danger"
        @click="setCount(0)"
      >
        Удалить
      </button>
    </td>
  </tr>
</template>

<script setup>
import { computed } from 'vue'
import { useCatalogStore } from '../stores/catalog'
import { useCartStore } from '../stores/cart'

const catalog = useCatalogStore()
const cart = useCartStore()

const props = defineProps(['itemId', 'count'])

const item = computed(() => catalog.findItem(props.itemId))

function setCount(newCount) {
  cart.setCount(props.itemId, +newCount)
}

const sum = computed(() => catalog.getPrice(props.itemId) * props.count)
</script>
