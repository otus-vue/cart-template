<template>
  <div class="catalog">
    <h1>Catalog</h1>
    <table
      class="table"
      v-if="!isLoading"
    >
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
        <Catalog-row
          v-for="item in catalog"
          :key="item.id"
          :item="item"
        ></Catalog-row>
      </tbody>
    </table>
    <h1 v-else>Loading ...</h1>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useCatalogStore } from '../stores/catalog'
import CatalogRow from './CatalogRow.vue'

const catalogStore = useCatalogStore()
const { catalog, isLoading } = storeToRefs(catalogStore)

catalogStore.loadCatalog().then((data) => (catalog.value = data))
</script>
