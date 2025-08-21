<template>
  <div class="catalog">
    <h1>Cart</h1>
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
          v-for="[itemId, count] in cartRows"
          :itemId="itemId"
          :count="count"
        ></Cart-row>
      </tbody>
    </table>

    <h1 class="text-right">Сумма {{ totalSum }}</h1>
  </div>
</template>

<style module>
.class {
  color: red;
}
</style>

<script setup>
import { storeToRefs } from 'pinia'
import { useCartStore } from '../stores/cart'
import CartRow from './CartRow.vue'

const { cartRows, totalSum } = storeToRefs(useCartStore())
</script>
