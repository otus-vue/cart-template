<template>
  <div class="catalog">
    <h1>Cart</h1>
    <template v-if="!catalog.isLoading">
      <table class="table">
        <thead>
          <tr>
            <th>Артикул</th>
            <th>Название</th>
            <th>Цена</th>
            <th>Количество</th>
            <th>Сумма</th>
            <th>Удалить</th>
          </tr>
        </thead>
        <tbody>
          <Cart-row
            v-for="[itemId, count] in Object.entries(cart)"
            :key="itemId"
            :itemId="itemId"
            :count="count"
          ></Cart-row>
        </tbody>
      </table>

      <h1 class="text-right">Сумма {{ totalSum }}</h1>
    </template>
    <p v-else>Loading ...</p>
  </div>
</template>

<script setup>
import CartRow from "./CartRow.vue";
import { storeToRefs } from "pinia";
import { useCartStore } from "@/stores/cart";
import { useCatalogStore } from "../stores/catalog";

const { cart, totalSum } = storeToRefs(useCartStore());
const catalog = useCatalogStore();
</script>
