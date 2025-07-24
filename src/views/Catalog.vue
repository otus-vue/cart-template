<template>
  <div class="catalog">
    <h1>Catalog v2</h1>
    <h3 v-if="isLoading">Loading</h3>
    <table v-else class="table">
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
  </div>
</template>

<script setup>
import { storeToRefs } from "pinia";
import { useCatalogStore } from "../stores/catalog";
import CatalogRow from "./CatalogRow.vue";

let catalogStore = useCatalogStore();
const { catalog, isLoading } = storeToRefs(catalogStore);
</script>
