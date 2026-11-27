<script setup>
import { RouterLink, RouterView } from 'vue-router';

</script>

<template>
  <div class="flex">
    <RouterLink to="/" class="a-clear capitalize">Home</RouterLink>
    <RouterLink to="/about" class="a-clear capitalize">About</RouterLink>
    <RouterLink to="/contact" class="a-clear capitalize">Contact</RouterLink>
  </div>

  <!-- imported content -->
   <div class="">
    <RouterView />
   </div>
</template>

<style scoped></style>
