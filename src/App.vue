<template>
  <NavBar />
  <div v-if="!store.state.toggle">
    <MainPage />
  </div>
  <div v-else>
    <About />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import NavBar from './components/NavBar.vue'
import MainPage from './components/MainPage.vue'
import About from './components/About.vue'
import { useStore } from "vuex";

const store = useStore();

onMounted(() => {
  // console.log('Fetching weather data for', weatherData.value.city);
  navigator.geolocation.getCurrentPosition((position) => {
    // console.log('Geolocation position:', position);
    const { latitude, longitude } = position.coords;
    // console.log('Latitude:', latitude, 'Longitude:', longitude);
    store.dispatch('getgWeatherBylocation', { lat: latitude, lon: longitude });
  });
});
</script>

<style lang="scss" scoped></style>