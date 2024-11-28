<script setup>
import { RouterLink, RouterView } from 'vue-router'
import Navigation from "@/views/Navigation.vue";
import Catalog from "@/views/Catalog.vue";
</script>

<template>
  <Navigation></Navigation>

  <RouterView />
</template>
