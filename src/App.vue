<script setup>
import { RouterLink, RouterView } from "vue-router";
import Navigation from "@/views/Navigation.vue";
import Catalog from "@/views/Catalog.vue";
import { useCatalogStore } from "@/stores/catalog";

let catalogStore = useCatalogStore();
catalogStore.loadCatalog();
</script>

<template>
  <Navigation></Navigation>

  <RouterView />
</template>
