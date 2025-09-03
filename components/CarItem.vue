<template>
  <div class="border rounded-lg p-4 shadow-md">
    <h2 class="text-xl font-bold">{{ car.make }} {{ car.model }}</h2>
    <p class="text-gray-600">Year: {{ car.year }}</p>
  </div>
</template>

<script setup>
defineProps({
  car: {
    type: Object,
    required: true
  }
});
</script>

<style scoped>
</style>