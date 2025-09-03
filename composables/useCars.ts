import { ref } from 'vue';
import carsData from '../data/cars.json';

export const useCars = () => {
  const cars = ref(carsData);
  const searchQuery = ref('');

  const filteredCars = computed(() => {
    return cars.value.filter(car => 
      car.make.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      car.model.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  });

  return {
    cars,
    searchQuery,
    filteredCars
  };
};