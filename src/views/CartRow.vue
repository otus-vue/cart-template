<template>
  <tr>
    <td>{{ item.id }}</td>
    <td>{{ item.title }}</td>
    <td>{{ item.price }}</td>
    <td>
      <input type="number" v-model.lazy="count" @blur="updateCount" />
    </td>
    <td>{{ sum }}</td>
    <td>
      <button class="btn btn-danger" @click="remove">
        Удалить
      </button>
    </td>
  </tr>
</template>

<script setup>
import { computed, ref } from "vue";
import { useCatalogStore } from "@/stores/catalog";
import { useCartStore } from "@/stores/cart";

const props = defineProps(['id', 'count'])

const catalogStore = useCatalogStore()
const cartStore = useCartStore()

const item = computed(() => catalogStore.findInCatalog(props.id))

const count = ref(props.count)

const sum = computed(() => item.value.price * count.value)

function updateCount() {
  cartStore.updateCount({ id: props.id, count: count.value })
}
function remove() {
  cartStore.updateCount({ id: props.id, count: 0 })
}
</script>
