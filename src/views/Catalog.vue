<template>
  <div class="catalog">
    <h1>Catalog</h1>
    <table class="table">
      <thead>
        <tr>
          <th>Артикул</th>
          <th>Название</th>
          <th>Цена</th>
          <th>Количество</th>
          <th>Сумма</th>
          <th>В корзину</th>
        </tr>
      </thead>
      <tbody>
        <Catalog-row v-for="item in items" :key="item.id"
                     :item="item"></Catalog-row>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import CatalogRow from "./CatalogRow.vue";
import { computed, onBeforeMount } from "vue";
import { useCatalogStore } from "@/stores/catalog";

const catalogStore = useCatalogStore()

const items = computed(() => catalogStore.items)

onBeforeMount(() => {
  return catalogStore.loadCatalog()
})
</script>
