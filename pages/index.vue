<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Мини-каталог автомобилей</h1>
    <input
      type="text"
      v-model="searchQuery"
      placeholder="Поиск по марке или модели"
      class="border p-2 mb-4 w-full"
    />
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <CarItem
        v-for="car in filteredCars"
        :key="car.id"
        :car="car"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const { cars } = useCars();
const searchQuery = ref('');

const filteredCars = computed(() => {
  return cars.value.filter(car => {
    return (
      car.make.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      car.model.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  });
});
</script>

<style scoped>
/* Здесь могут быть дополнительные стили, если необходимо */
</style>